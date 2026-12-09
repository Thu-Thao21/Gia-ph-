"""Tests verifying AccessService permission enforcement on previously unguarded endpoints.

Covers:
- GET/POST/DELETE /api/v1/families/{family_id}/documents
- GET /api/v1/families/{family_id}/announcements
- GET/DELETE /api/v1/members/{person_id}/burial
- GET/POST /api/v1/families/{family_id}/location-proposals
"""

from __future__ import annotations

import uuid
from types import SimpleNamespace

import httpx
import pytest

from app.db.postgres import get_db
from app.dependencies.auth import get_current_account
from app.main import app
from app.repositories.access_repository import AccessRepository


class _FakeScalarResult:
    def __init__(self, obj=None):
        self._obj = obj

    def scalar_one_or_none(self):
        return self._obj

    def scalars(self):
        return self

    def all(self):
        return [] if self._obj is None else [self._obj]


class _FakeDB:
    def __init__(self, person_obj=None):
        self.person_obj = person_obj

    async def execute(self, stmt, params=None):
        sql_str = str(stmt)
        if "lineage_access_grants" in sql_str or "inter_clan_person_mappings" in sql_str:
            return _FakeScalarResult(None)
        return _FakeScalarResult(self.person_obj)


@pytest.fixture
def outsider_client(monkeypatch):
    async def _no_roles(self, account_id, family_id=None):
        return set()

    async def _no_membership(self, account_id, family_id):
        return None

    monkeypatch.setattr(AccessRepository, "get_active_roles", _no_roles)
    monkeypatch.setattr(AccessRepository, "get_active_membership", _no_membership)

    account = SimpleNamespace(
        id=uuid.uuid4(),
        user_id=uuid.uuid4(),
        status="ACTIVE",
        primary_role="member",
        display_name="Outsider",
    )
    person = SimpleNamespace(id=uuid.uuid4(), family_id=uuid.uuid4(), branch_id=None)

    async def _override_db():
        yield _FakeDB(person_obj=person)

    async def _override_account():
        return account

    app.dependency_overrides[get_db] = _override_db
    app.dependency_overrides[get_current_account] = _override_account
    try:
        yield person
    finally:
        app.dependency_overrides.clear()


async def test_documents_endpoints_return_403_for_outsider(outsider_client):
    fam_id = uuid.uuid4()
    doc_id = uuid.uuid4()
    async with httpx.AsyncClient(
        transport=httpx.ASGITransport(app=app), base_url="http://test"
    ) as client:
        r_get = await client.get(f"/api/v1/families/{fam_id}/documents")
        r_post = await client.post(
            f"/api/v1/families/{fam_id}/documents",
            json={"title": "Test doc"},
        )
        r_del = await client.delete(f"/api/v1/families/{fam_id}/documents/{doc_id}")

    assert r_get.status_code == 403
    assert r_post.status_code == 403
    assert r_del.status_code == 403


async def test_announcements_get_returns_403_for_outsider(outsider_client):
    fam_id = uuid.uuid4()
    async with httpx.AsyncClient(
        transport=httpx.ASGITransport(app=app), base_url="http://test"
    ) as client:
        r_get = await client.get(f"/api/v1/families/{fam_id}/announcements")

    assert r_get.status_code == 403


async def test_burial_get_and_delete_return_403_for_outsider(outsider_client):
    person = outsider_client
    async with httpx.AsyncClient(
        transport=httpx.ASGITransport(app=app), base_url="http://test"
    ) as client:
        r_get = await client.get(f"/api/v1/members/{person.id}/burial")
        r_del = await client.delete(f"/api/v1/members/{person.id}/burial")

    assert r_get.status_code == 403
    assert r_del.status_code == 403


async def test_location_proposals_get_and_post_return_403_for_outsider(outsider_client):
    fam_id = uuid.uuid4()
    async with httpx.AsyncClient(
        transport=httpx.ASGITransport(app=app), base_url="http://test"
    ) as client:
        r_get = await client.get(f"/api/v1/families/{fam_id}/location-proposals")
        r_post = await client.post(
            f"/api/v1/families/{fam_id}/location-proposals",
            json={"targetType": "BURIAL", "reason": "IDOR test"},
        )

    assert r_get.status_code == 403
    assert r_post.status_code == 403
