import { useSearchParams } from 'react-router-dom';
import { ChipRow, EmptyState, FilterChip, PageTitle } from '@/components/ui';
import { CATEGORIES } from '@/lib/constants/categories';
import { useProgress } from '@/features/progress';
import { CategorySection } from './components/CategorySection';
import { searchWords, useVocabList } from './hooks/useVocabList';
import { useWordModal } from './hooks/useWordModal';

const ALL = 'all';
const SAVED = 'saved';

/**
 * หน้าคำศัพท์ /vocab
 * URL params: ?cat=<category id> เลือกหมวด, ?cat=saved คำที่บันทึกไว้, ?q=<คำค้น> (มาจากช่องค้นหาใน Topbar)
 */
export default function VocabPage() {
  const [params, setParams] = useSearchParams();
  const { words, loading, error } = useVocabList();
  const { isLearned, savedIds, toggleSave } = useProgress();
  const { openWord } = useWordModal();

  const cat = params.get('cat') ?? ALL;
  const q = (params.get('q') ?? '').trim();
  const savedOnly = cat === SAVED;
  const pool = savedOnly ? words.filter((w) => savedIds.includes(w.id)) : words;
  const matches = q ? searchWords(pool, q) : null;

  const setCat = (id) => {
    const next = new URLSearchParams(params);
    if (id === ALL) next.delete('cat');
    else next.set('cat', id);
    setParams(next, { replace: true });
  };

  const sections = CATEGORIES.filter((c) => cat === ALL || savedOnly || cat === c.id)
    .map((c) => {
      const all = words.filter((w) => w.categoryId === c.id);
      const shown = all.filter((w) => (matches ?? pool).includes(w));
      return { category: c, words: shown, comingSoon: !savedOnly && all.length === 0 };
    })
    // ระหว่างค้นหา ซ่อนหมวดที่ไม่มีผล; ปกติแสดงหมวดว่างพร้อมป้าย "เร็ว ๆ นี้"
    .filter((s) => s.words.length > 0 || (!q && s.comingSoon));

  const meta = q
    ? `ผลการค้นหา “${q}” · ${matches.length} คำ`
    : savedOnly
      ? `คำที่บันทึกไว้ · ${pool.length} คำ`
      : `${words.length} คำ · ${CATEGORIES.length} หมวด`;

  return (
    <div className="flex flex-col gap-7">
      <div className="flex flex-col gap-4">
        <PageTitle meta={meta}>คำศัพท์</PageTitle>
        <ChipRow>
          <FilterChip active={cat === ALL} onClick={() => setCat(ALL)}>
            ทั้งหมด
          </FilterChip>
          <FilterChip active={savedOnly} onClick={() => setCat(SAVED)}>
            ♥ ที่บันทึกไว้
          </FilterChip>
          {CATEGORIES.map((c) => (
            <FilterChip key={c.id} active={cat === c.id} onClick={() => setCat(c.id)}>
              {c.name}
            </FilterChip>
          ))}
        </ChipRow>
      </div>

      {loading && <EmptyState>กำลังโหลดคำศัพท์…</EmptyState>}
      {error && <EmptyState>โหลดคำศัพท์ไม่สำเร็จ ลองรีเฟรชหน้าอีกครั้ง</EmptyState>}
      {!loading && q && matches.length === 0 && <EmptyState>ไม่พบคำศัพท์ที่ค้นหา</EmptyState>}

      {!loading && savedOnly && pool.length === 0 && (
        <EmptyState>ยังไม่มีคำที่บันทึก กด ♡ ที่คำแนะนำในหน้าแรกเพื่อเก็บไว้ที่นี่</EmptyState>
      )}

      {sections.map((s) => (
        <CategorySection
          key={s.category.id}
          category={s.category}
          words={s.words}
          comingSoon={s.comingSoon}
          isLearned={isLearned}
          onOpenWord={openWord}
          onUnsave={savedOnly ? toggleSave : undefined}
        />
      ))}
    </div>
  );
}
