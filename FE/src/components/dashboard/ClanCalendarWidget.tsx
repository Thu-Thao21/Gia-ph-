import React, { useEffect, useMemo, useState } from 'react';
import apiClient from '../../api/axios';

export interface ClanCalendarWidgetProps {
  clanId?: string;
  clanName?: string;
  membersList?: any[];
}

interface CalendarDayEvent {
  type: 'holiday' | 'event' | 'memorial';
  title: string;
}

interface DbAnnouncementItem {
  id: string;
  title: string;
  content?: string;
  category?: string;
  createdAt?: string;
}

const CAN = ['Canh', 'Tân', 'Nhâm', 'Quý', 'Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ'];
const CHI = ['Thân', 'Dậu', 'Tuất', 'Hợi', 'Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi'];

function getCanChiYear(year: number): string {
  return `${CAN[year % 10]} ${CHI[year % 12]}`;
}

function getLunarParts(date: Date): { day: number; month: number; isFirstOrFull: boolean } {
  try {
    const parts = new Intl.DateTimeFormat('en-US-u-ca-chinese', {
      day: 'numeric',
      month: 'numeric',
    }).formatToParts(date);
    const d = Number(parts.find((p) => p.type === 'day')?.value || 1);
    const mRaw = parts.find((p) => p.type === 'month')?.value || '1';
    const m = parseInt(mRaw.replace(/\D/g, ''), 10) || 1;
    return { day: d, month: m, isFirstOrFull: d === 1 || d === 15 };
  } catch {
    return { day: date.getDate(), month: date.getMonth() + 1, isFirstOrFull: false };
  }
}

function parseFullDate(dateStr?: string | null): { year: number; month: number; day: number } | null {
  if (!dateStr) return null;
  const s = String(dateStr).trim();
  const iso = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (iso) return { year: Number(iso[1]), month: Number(iso[2]), day: Number(iso[3]) };
  const dmy = s.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})/);
  if (dmy) return { day: Number(dmy[1]), month: Number(dmy[2]), year: Number(dmy[3]) };
  return null;
}

function parseMonthDay(dateStr?: string | null): { month: number; day: number } | null {
  if (!dateStr) return null;
  const s = String(dateStr).trim();
  const iso = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (iso) return { month: Number(iso[2]), day: Number(iso[3]) };
  const dmy = s.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})/);
  if (dmy) return { day: Number(dmy[1]), month: Number(dmy[2]) };
  return null;
}

export const ClanCalendarWidget: React.FC<ClanCalendarWidgetProps> = ({
  clanId,
  clanName,
  membersList = [],
}) => {
  const today = useMemo(() => new Date(), []);
  const [viewYear, setViewYear] = useState<number>(today.getFullYear());
  const [viewMonth, setViewMonth] = useState<number>(today.getMonth()); // 0..11
  const [selectedDateKey, setSelectedDateKey] = useState<string>(
    `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`
  );
  const [dbEvents, setDbEvents] = useState<DbAnnouncementItem[]>([]);

  useEffect(() => {
    let active = true;
    if (!clanId) {
      setDbEvents([]);
      return;
    }
    apiClient
      .get(`/families/${clanId}/announcements`)
      .then((res) => {
        if (!active) return;
        const rows = Array.isArray(res.data) ? res.data : [];
        setDbEvents(rows);
      })
      .catch(() => {
        if (active) setDbEvents([]);
      });
    return () => {
      active = false;
    };
  }, [clanId]);

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const cells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1);
    const startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0
    const startDate = new Date(viewYear, viewMonth, 1 - startOffset);

    const list: Array<{
      date: Date;
      inCurrentMonth: boolean;
      lunar: { day: number; month: number; isFirstOrFull: boolean };
      events: CalendarDayEvent[];
      key: string;
    }> = [];

    for (let i = 0; i < 42; i++) {
      const d = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate() + i);
      const lunar = getLunarParts(d);
      const sMonth = d.getMonth() + 1;
      const sDay = d.getDate();
      const events: CalendarDayEvent[] = [];

      // Major Vietnamese solar/lunar holidays
      if (sMonth === 1 && sDay === 1) events.push({ type: 'holiday', title: 'Tết Dương lịch' });
      if (sMonth === 4 && sDay === 30) events.push({ type: 'holiday', title: 'Giải phóng miền Nam' });
      if (sMonth === 5 && sDay === 1) events.push({ type: 'holiday', title: 'Quốc tế Lao động' });
      if (sMonth === 9 && sDay === 2) events.push({ type: 'holiday', title: 'Quốc khánh 2/9' });
      if (lunar.month === 3 && lunar.day === 10) events.push({ type: 'holiday', title: 'Giỗ Tổ Hùng Vương' });

      // Real clan announcements / events from database
      dbEvents.forEach((item) => {
        const parsed = parseFullDate(item.createdAt);
        if (
          parsed &&
          parsed.year === d.getFullYear() &&
          parsed.month === sMonth &&
          parsed.day === sDay
        ) {
          const cat = (item.category || '').toLowerCase();
          events.push({
            type: cat === 'memorial' ? 'memorial' : 'event',
            title: item.title,
          });
        }
      });

      // Real memorial dates (ngày giỗ) from clan membersList in database
      membersList.forEach((m) => {
        const deathMd = parseMonthDay(m.deathDate || m.death_date);
        if (deathMd && deathMd.month === sMonth && deathMd.day === sDay) {
          events.push({
            type: 'memorial',
            title: `Giỗ: ${m.fullName || m.full_name || 'Thành viên'}`,
          });
        }
      });

      list.push({
        date: d,
        inCurrentMonth: d.getMonth() === viewMonth,
        lunar,
        events,
        key: `${d.getFullYear()}-${sMonth}-${sDay}`,
      });
    }
    return list;
  }, [viewYear, viewMonth, dbEvents, membersList]);

  const selectedCell = cells.find((c) => c.key === selectedDateKey) || cells.find((c) => c.inCurrentMonth) || cells[0];
  const todayKey = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
  const isToday = (k: string) => k === todayKey;

  return (
    <div
      style={{
        background: '#ffffff',
        borderRadius: '16px',
        border: '1px solid #e2e8f0',
        padding: '18px 20px',
        marginBottom: '24px',
        boxShadow: '0 4px 16px rgba(15, 23, 42, 0.04)',
      }}
    >
      {/* Top month controls */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '10px',
          marginBottom: '12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            type="button"
            onClick={goPrevMonth}
            style={{
              border: '1px solid #cbd5e1',
              background: '#f8fafc',
              borderRadius: '8px',
              padding: '4px 10px',
              cursor: 'pointer',
              fontWeight: 700,
            }}
            aria-label="Tháng trước"
          >
            ‹
          </button>
          <span style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a' }}>
            Tháng {viewMonth + 1} / {viewYear}
          </span>
          <button
            type="button"
            onClick={goNextMonth}
            style={{
              border: '1px solid #cbd5e1',
              background: '#f8fafc',
              borderRadius: '8px',
              padding: '4px 10px',
              cursor: 'pointer',
              fontWeight: 700,
            }}
            aria-label="Tháng sau"
          >
            ›
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            setViewYear(today.getFullYear());
            setViewMonth(today.getMonth());
            setSelectedDateKey(todayKey);
          }}
          style={{
            border: '1px solid #2563eb',
            background: '#eff6ff',
            color: '#1d4ed8',
            borderRadius: '8px',
            padding: '5px 12px',
            fontSize: '12.5px',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Hôm nay
        </button>
      </div>

      {/* Heritage Banner */}
      <div
        style={{
          borderRadius: '12px 12px 0 0',
          padding: '16px 20px',
          background: 'linear-gradient(120deg, #1e3a8a 0%, #2563eb 60%, #3b82f6 100%)',
          color: '#ffffff',
        }}
      >
        <div style={{ fontSize: '17px', fontWeight: 800 }}>
          Lịch {clanName && clanName !== 'Chưa tham gia dòng họ' ? clanName : 'Dòng họ Gia Phả Việt'} {viewYear}
        </div>
        <div style={{ fontSize: '12.5px', opacity: 0.9, fontStyle: 'italic', marginTop: '2px' }}>
          Uống nước nhớ nguồn – Gia đạo bình an
        </div>
      </div>

      {/* Blue Lunar Year Bar */}
      <div
        style={{
          background: '#1d4ed8',
          color: '#ffffff',
          padding: '8px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '13px',
          fontWeight: 700,
        }}
      >
        <span>THÁNG {viewMonth + 1} / {viewYear}</span>
        <span>Năm {getCanChiYear(viewYear)}</span>
      </div>

      {/* 7-column Weekday Header */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
          borderLeft: '1px solid #e2e8f0',
          borderRight: '1px solid #e2e8f0',
          background: '#f8fafc',
        }}
      >
        {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((w, idx) => (
          <div
            key={w}
            style={{
              textAlign: 'center',
              padding: '8px 4px',
              fontSize: '12px',
              fontWeight: 700,
              color: idx === 6 ? '#dc2626' : idx === 5 ? '#d97706' : '#334155',
              borderBottom: '1px solid #e2e8f0',
            }}
          >
            {w}
          </div>
        ))}
      </div>

      {/* 42 Day Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, minmax(0, 1fr))',
          borderLeft: '1px solid #e2e8f0',
        }}
      >
        {cells.map((cell, idx) => {
          const isSunday = idx % 7 === 6;
          const selected = cell.key === selectedDateKey;
          const current = isToday(cell.key);
          return (
            <button
              key={cell.key}
              type="button"
              onClick={() => setSelectedDateKey(cell.key)}
              style={{
                minHeight: '64px',
                padding: '6px 7px',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                background: !cell.inCurrentMonth
                  ? '#f8fafc'
                  : selected
                  ? '#eff6ff'
                  : '#ffffff',
                border: current ? '2px solid #2563eb' : 'none',
                borderRight: current ? '2px solid #2563eb' : '1px solid #e2e8f0',
                borderBottom: current ? '2px solid #2563eb' : '1px solid #e2e8f0',
                cursor: 'pointer',
                opacity: cell.inCurrentMonth ? 1 : 0.48,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', width: '100%' }}>
                <span
                  style={{
                    fontSize: '14px',
                    fontWeight: current || selected ? 800 : 600,
                    color: isSunday ? '#dc2626' : '#0f172a',
                  }}
                >
                  {cell.date.getDate()}
                </span>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: cell.lunar.isFirstOrFull ? 700 : 500,
                    color: cell.lunar.isFirstOrFull ? '#dc2626' : '#64748b',
                  }}
                >
                  {cell.lunar.day === 1 ? `1/${cell.lunar.month}` : cell.lunar.day}
                </span>
              </div>

              {cell.events.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', marginTop: '3px', width: '100%' }}>
                  {cell.events.slice(0, 2).map((ev, eIdx) => (
                    <span
                      key={eIdx}
                      style={{
                        fontSize: '10px',
                        fontWeight: 600,
                        padding: '1px 4px',
                        borderRadius: '4px',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        background:
                          ev.type === 'memorial'
                            ? '#fee2e2'
                            : ev.type === 'event'
                            ? '#dbeafe'
                            : '#fef3c7',
                        color:
                          ev.type === 'memorial'
                            ? '#991b1b'
                            : ev.type === 'event'
                            ? '#1e40af'
                            : '#92400e',
                      }}
                    >
                      {ev.title}
                    </span>
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Legend & Selected Day Details */}
      <div
        style={{
          marginTop: '12px',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '10px',
          fontSize: '12px',
          color: '#475569',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          <span><strong style={{ color: '#d97706' }}>●</strong> Nghỉ lễ</span>
          <span><strong style={{ color: '#dc2626' }}>●</strong> Mùng 1 &amp; Rằm / Ngày Giỗ</span>
          <span><strong style={{ color: '#2563eb' }}>●</strong> Sự kiện dòng họ</span>
        </div>
        {selectedCell && (
          <div style={{ fontWeight: 600, color: '#0f172a' }}>
            Ngày {selectedCell.date.getDate()}/{selectedCell.date.getMonth() + 1}/{selectedCell.date.getFullYear()} (Âm lịch: {selectedCell.lunar.day}/{selectedCell.lunar.month})
            {selectedCell.events.length > 0 ? ` — ${selectedCell.events.map((e) => e.title).join(', ')}` : ''}
          </div>
        )}
      </div>
    </div>
  );
};

export default ClanCalendarWidget;
