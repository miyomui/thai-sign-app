import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button, HeartButton, ProgressBar } from '@/components/ui';
import { ROUTES } from '@/lib/constants/routes';
import { AvatarStage, useAvatarPlayer } from '@/features/avatar';
import { useProgress } from '@/features/progress';
import { ChoiceButton, ResultPanel, choiceState, useQuiz } from '@/features/quiz';
import { PRACTICE_QUESTIONS } from './mock/questions';

const panelClass = 'rounded-panel border-[1.5px] border-primary bg-bg';

/** หน้าฝึกทบทวน /practice */
export default function PracticePage() {
  const quiz = useQuiz(PRACTICE_QUESTIONS);
  const { isSaved, toggleSave, recordQuizResult } = useProgress();
  const q = quiz.question;
  const player = useAvatarPlayer({ clipId: q?.vocabId });

  useEffect(() => {
    if (!quiz.done) return;
    recordQuizResult({
      source: 'practice',
      score: quiz.score,
      total: quiz.total,
      wrongIds: quiz.wrongIndexes.map((i) => PRACTICE_QUESTIONS[i].vocabId),
    });
    // บันทึกครั้งเดียวเมื่อทำครบ (จึงใส่แค่ quiz.done ใน dependency)
  }, [quiz.done]);

  return (
    <div className="mx-auto flex max-w-[900px] flex-col gap-4">
      <Link to={ROUTES.vocab} className="flex h-10 items-center self-start text-[15px] font-semibold no-underline">
        ← กลับไปหน้าคำศัพท์
      </Link>

      {!quiz.done ? (
        <div className={`${panelClass} flex flex-col items-center gap-5 p-6`}>
          <div className="flex w-full items-center gap-4">
            <span className="whitespace-nowrap font-display text-[15px] font-semibold">
              ข้อ {quiz.index + 1}/{quiz.total}
            </span>
            <ProgressBar value={quiz.progressPct} label="ความคืบหน้าการทบทวน" className="flex-1" />
            <HeartButton saved={isSaved(q.vocabId)} onToggle={() => toggleSave(q.vocabId)} />
          </div>

          {/* ห้ามแสดงคำตอบ (q.th) ในส่วนนี้ ทั้งข้อความและ aria-label */}
          <div className="w-full max-w-[540px]">
            <AvatarStage
              player={player}
              clipId={q.vocabId}
              ariaLabel="ท่าภาษามือของข้อนี้"
              className="aspect-[16/10] rounded-card"
            />
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <Button variant="ghost" onClick={player.replay}>
              ▶ เล่นท่า
            </Button>
            <Button variant="ghost" active={player.speed === 0.5} onClick={player.toggleSlow}>
              {player.speed === 1 ? 'ช้า 0.5x' : 'ปกติ 1x'}
            </Button>
          </div>

          <h2 className="m-0 rounded-full bg-secondary px-[18px] py-2 text-base font-semibold">
            ภาษามือที่แสดงคือคำใด
          </h2>
          <div className="h-px w-full bg-secondary" />

          <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3">
            {q.choices.map((c, i) => (
              <ChoiceButton key={c} state={choiceState(quiz, i)} onClick={() => quiz.pick(i)}>
                {c}
              </ChoiceButton>
            ))}
          </div>

          <div aria-live="polite" className="flex min-h-[52px] flex-wrap items-center justify-center gap-4">
            {quiz.answered && (
              <>
                <span className="text-base font-semibold">
                  {quiz.isCorrect ? '✓ ถูกต้อง เก่งมาก!' : `✕ ยังไม่ถูก คำตอบที่ถูกคือ “${q.th}”`}
                </span>
                <Button variant="dark" size="lg" onClick={quiz.next}>
                  {quiz.isLast ? 'ดูผลคะแนน' : 'ข้อถัดไป'}
                </Button>
              </>
            )}
          </div>
        </div>
      ) : (
        <div className={panelClass}>
          <ResultPanel
            title="ทบทวนครบแล้ว"
            className="py-14"
            actions={
              <Button variant="dark" size="lg" onClick={quiz.restart}>
                ฝึกอีกครั้ง
              </Button>
            }
          >
            <p className="m-0 text-lg">
              ได้ {quiz.score} จาก {quiz.total} ข้อ
            </p>
          </ResultPanel>
        </div>
      )}
    </div>
  );
}
