# ============================================================
# CHỨC NĂNG: MODULE MODELS/GENEALOGY/REPOSITORY.PY
# Thuộc phân hệ: Backend / models
# Mục đích: Xử lý logic, định tuyến hoặc truy xuất dữ liệu tương ứng trong MFGMS-AI.
# ============================================================
"""M03. Genealogy Model - Data Access Repository."""

from __future__ import annotations

import uuid
from typing import List, Optional, Tuple

from sqlalchemy import and_, delete, func, or_, select, text, update
from sqlalchemy.ext.asyncio import AsyncSession

from app.models.genealogy.entities import Person, PersonBurial, PersonClosure, Relationship


class GenealogyRepository:
    def __init__(self, db: AsyncSession):
        self.db = db

    async def get_person_by_id(self, person_id: str) -> Optional[Person]:
        result = await self.db.execute(select(Person).where(Person.id == person_id))
        return result.scalar_one_or_none()

    async def get_persons_by_family(self, family_id: str) -> List[Person]:
        result = await self.db.execute(
            select(Person)
            .where(Person.family_id == family_id)
            .order_by(Person.generation, Person.full_name)
        )
        return list(result.scalars().all())

    async def search_persons(
        self,
        family_id: str,
        search: Optional[str] = None,
        gender: Optional[str] = None,
        branch_id: Optional[str] = None,
        is_living: Optional[bool] = None,
        limit: int = 50,
        offset: int = 0,
    ) -> List[Person]:
        stmt = select(Person).where(Person.family_id == family_id)
        if search:
            escaped = str(search).replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")
            stmt = stmt.where(Person.full_name.ilike(f"%{escaped}%"))
        if gender:
            stmt = stmt.where(Person.gender.ilike(gender))
        if branch_id:
            stmt = stmt.where(Person.branch_id == branch_id)
        if is_living is not None:
            stmt = stmt.where(Person.is_alive == is_living)
        stmt = stmt.order_by(Person.generation, Person.full_name).limit(limit).offset(offset)
        result = await self.db.execute(stmt)
        return list(result.scalars().all())

    @staticmethod
    def _burial_has_coordinates():
        """latitude/longitude NOT NULL theo schema hiện tại, nhưng (0, 0) là giá trị dùng để báo
        "chưa nhập tọa độ" ở nơi khác trong hệ thống (bản đồ FE coi (0,0) là không hợp lệ) — bản ghi
        kiểu đó cũng bị loại khỏi bản đồ để nhất quán, không chỉ NULL."""
        return and_(
            PersonBurial.latitude.is_not(None),
            PersonBurial.longitude.is_not(None),
            or_(PersonBurial.latitude != 0, PersonBurial.longitude != 0),
        )

    async def count_clan_burials(self, clan_id: uuid.UUID, privacy_levels: List[str]) -> int:
        """Tổng số mộ phần của dòng họ khớp bộ lọc riêng tư + có tọa độ (trước khi phân trang)."""
        if not privacy_levels:
            return 0
        stmt = (
            select(func.count(PersonBurial.burial_id))
            .where(
                PersonBurial.clan_id == clan_id,
                PersonBurial.privacy_level.in_(privacy_levels),
                self._burial_has_coordinates(),
            )
        )
        result = await self.db.execute(stmt)
        return int(result.scalar_one())

    async def list_clan_burials(
        self,
        clan_id: uuid.UUID,
        privacy_levels: List[str],
        limit: int = 200,
        offset: int = 0,
    ) -> List[Tuple[PersonBurial, str]]:
        """Mộ phần có tọa độ của một dòng họ, lọc theo các mức privacyLevel được phép xem, kèm tên
        người (JOIN bảng persons, một truy vấn duy nhất — không N+1). Sắp xếp ổn định để phân trang
        không trùng/lặp trang giữa các lần gọi."""
        if not privacy_levels:
            return []
        stmt = (
            select(PersonBurial, Person.full_name)
            .join(Person, Person.id == PersonBurial.person_id)
            .where(
                PersonBurial.clan_id == clan_id,
                PersonBurial.privacy_level.in_(privacy_levels),
                self._burial_has_coordinates(),
            )
            .order_by(PersonBurial.updated_at.desc(), PersonBurial.burial_id)
            .limit(limit)
            .offset(offset)
        )
        result = await self.db.execute(stmt)
        return [(row[0], row[1]) for row in result.all()]

    async def create_person(self, person: Person) -> Person:
        self.db.add(person)
        await self.db.flush()
        return person

    async def update_person(self, person_id: str, data: dict) -> Optional[Person]:
        result = await self.db.execute(
            update(Person).where(Person.id == person_id).values(**data).returning(Person)
        )
        return result.scalar_one_or_none()

    async def get_relationship(
        self, relationship_id: str, family_id: str
    ) -> Optional[Relationship]:
        result = await self.db.execute(
            select(Relationship).where(
                Relationship.id == relationship_id,
                Relationship.family_id == family_id,
            )
        )
        return result.scalar_one_or_none()

    async def get_relationships_by_family(self, family_id: str) -> List[Relationship]:
        result = await self.db.execute(
            select(Relationship).where(Relationship.family_id == family_id)
        )
        return list(result.scalars().all())

    async def create_relationship(self, relationship: Relationship) -> Relationship:
        self.db.add(relationship)
        await self.db.flush()
        return relationship

    async def check_existing_relationship(
        self, family_id: str, from_id: str, to_id: str, rel_type: str
    ) -> bool:
        result = await self.db.execute(
            select(Relationship.id).where(
                Relationship.family_id == family_id,
                Relationship.from_member_id == from_id,
                Relationship.to_member_id == to_id,
                Relationship.relationship_type == rel_type,
            )
        )
        return result.scalars().first() is not None

    async def check_existing_spouse_relationship(
        self, family_id: str, first_id: str, second_id: str
    ) -> bool:
        result = await self.db.execute(
            select(Relationship.id).where(
                Relationship.family_id == family_id,
                Relationship.relationship_type == "SPOUSE",
                or_(
                    and_(
                        Relationship.from_member_id == first_id,
                        Relationship.to_member_id == second_id,
                    ),
                    and_(
                        Relationship.from_member_id == second_id,
                        Relationship.to_member_id == first_id,
                    ),
                ),
            )
        )
        return result.scalars().first() is not None

    async def delete_relationship(self, relationship_id: str, family_id: str) -> bool:
        result = await self.db.execute(
            delete(Relationship).where(
                Relationship.id == relationship_id,
                Relationship.family_id == family_id,
            )
        )
        return result.rowcount > 0

    async def delete_spouse_pair(
        self, family_id: str, first_id: str, second_id: str
    ) -> None:
        await self.db.execute(
            delete(Relationship).where(
                Relationship.family_id == family_id,
                Relationship.relationship_type == "SPOUSE",
                or_(
                    and_(
                        Relationship.from_member_id == first_id,
                        Relationship.to_member_id == second_id,
                    ),
                    and_(
                        Relationship.from_member_id == second_id,
                        Relationship.to_member_id == first_id,
                    ),
                ),
            )
        )

    async def insert_closure_self(self, person_id: str, family_id: str) -> None:
        await self.db.execute(
            text(
                """
                INSERT INTO person_closure (ancestor_id, descendant_id, depth)
                SELECT person_id, person_id, 0
                FROM persons
                WHERE person_id = CAST(:person_id AS UUID) AND clan_id = CAST(:family_id AS UUID)
                ON CONFLICT (ancestor_id, descendant_id) DO NOTHING
                """
            ),
            {"person_id": str(person_id), "family_id": str(family_id)},
        )

    # CHỨC NĂNG: Closure Table: Cập nhật toàn bộ đường đi (ancestor, descendant, depth) khi thêm quan hệ cha-con
    async def rebuild_closure_for_parent_child(
        self, parent_id: str, child_id: str, family_id: str
    ) -> None:
        await self.db.execute(
            text(
                """
                INSERT INTO person_closure (ancestor_id, descendant_id, depth)
                SELECT a.ancestor_id, c.descendant_id, a.depth + c.depth + 1
                FROM person_closure a
                CROSS JOIN person_closure c
                JOIN persons ancestor ON ancestor.person_id = a.ancestor_id
                JOIN persons descendant ON descendant.person_id = c.descendant_id
                WHERE a.descendant_id = CAST(:parent_id AS UUID)
                  AND c.ancestor_id = CAST(:child_id AS UUID)
                  AND ancestor.clan_id = CAST(:family_id AS UUID)
                  AND descendant.clan_id = CAST(:family_id AS UUID)
                ON CONFLICT (ancestor_id, descendant_id) 
                DO UPDATE SET depth = LEAST(person_closure.depth, EXCLUDED.depth)
                """
            ),
            {"family_id": str(family_id), "parent_id": str(parent_id), "child_id": str(child_id)},
        )

    async def delete_closure_for_parent_child(
        self, parent_id: str, child_id: str, family_id: str
    ) -> None:
        await self.db.execute(
            text(
                """
                DELETE FROM person_closure
                WHERE ancestor_id IN (
                    SELECT pc.ancestor_id
                    FROM person_closure pc
                    JOIN persons p ON p.person_id = pc.ancestor_id
                    WHERE pc.descendant_id = CAST(:parent_id AS UUID) AND p.clan_id = CAST(:family_id AS UUID)
                )
                  AND descendant_id IN (
                    SELECT pc.descendant_id
                    FROM person_closure pc
                    JOIN persons p ON p.person_id = pc.descendant_id
                    WHERE pc.ancestor_id = CAST(:child_id AS UUID) AND p.clan_id = CAST(:family_id AS UUID)
                )
                  AND depth > 0
                """
            ),
            {"family_id": str(family_id), "parent_id": str(parent_id), "child_id": str(child_id)},
        )

    async def get_max_depth_for_descendant(
        self, descendant_id: str, family_id: str
    ) -> int:
        result = await self.db.execute(
            select(PersonClosure.depth)
            .join(Person, Person.id == PersonClosure.ancestor_id)
            .where(
                PersonClosure.descendant_id == descendant_id,
                Person.family_id == family_id,
            )
            .order_by(PersonClosure.depth.desc())
            .limit(1)
        )
        return result.scalar_one_or_none() or 0

    # CHỨC NĂNG: Tìm tổ tiên: Truy vấn bảng PERSON_CLOSURE theo descendant_id
    async def get_ancestors(self, person_id: str, family_id: str) -> List[dict]:
        result = await self.db.execute(
            select(Person, PersonClosure.depth)
            .join(PersonClosure, Person.id == PersonClosure.ancestor_id)
            .where(
                PersonClosure.descendant_id == person_id,
                PersonClosure.depth > 0,
                Person.family_id == family_id,
            )
            .order_by(PersonClosure.depth)
        )
        return [{"person": row[0], "depth": row[1]} for row in result.all()]

    # CHỨC NĂNG: Tìm hậu duệ: Truy vấn bảng PERSON_CLOSURE theo ancestor_id
    async def get_descendants(self, person_id: str, family_id: str) -> List[dict]:
        result = await self.db.execute(
            select(Person, PersonClosure.depth)
            .join(PersonClosure, Person.id == PersonClosure.descendant_id)
            .where(
                PersonClosure.ancestor_id == person_id,
                PersonClosure.depth > 0,
                Person.family_id == family_id,
            )
            .order_by(PersonClosure.depth)
        )
        return [{"person": row[0], "depth": row[1]} for row in result.all()]
