import { useEffect, useMemo, useState } from 'react';
import { Button, IconButton, Modal, ProgressBar } from '@/components/ui';
import { AvatarStage, useAvatarPlayer } from '@/features/avatar';
import { useProgress } from '@/features/progress';
import { ChoiceButton, ResultPanel, choiceState, useQuiz } from '@/features/quiz';
import { useVocabList } from '@/features/vocab';
import { buildQuestions } from './exerciseQuestions';

/** ปุ่มควบคุมอวตารที่ใช้ในแบบฝึกหัด */
function PlayerButtons({ player, halfOnly }) {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {halfOnly ? (
        <Button variant="ghost" onClick={() => { player.setSpeed(0.5); player.playSegment(0, 50); }}>
          ▶ ดูครึ่งแรก (ช้า)
        </Button>
      ) : (
        <Button variant="ghost" onClick={player.replay}>
          ⟲ เล่นซ้ำ
        </Button>
      )}
      {!halfOnly && (
        <Button variant="ghost" active={player.speed === 0.5} onClick={player.toggleSlow}>
          {player.speed === 1 ? 'ช้า 0.5x' : 'ปกติ 1x'}
        </Button>
      )}
    </div>
  );
}

/** ข้อสอบแบบเลือกตอบ: ดูท่า (เต็มหรือครึ่งแรก) → เลือกคำไทย */
function ChoiceRound({ questions, halfOnly, onFinish }) {
  const quiz = useQuiz(questions);
  const q = quiz.question;
  const player = useAvatarPlayer({ clipId: q.word.id });

  useEffect(() => {
    if (!quiz.done) return;
    onFinish({ score: quiz.score, total: quiz.total, wrongIds: quiz.wrongIndexes.map((i) => questions[i].word.id) });
    // รายงานผลครั้งเดียวเมื่อทำครบ
  }, [quiz.done]);

  if (quiz.done) return null;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <span className="whitespace-nowrap font-display text-[15px] font-semibold">
          ข้อ {quiz.index + 1}/{quiz.total}
        </span>
        <ProgressBar value={quiz.progressPct} label="ความคืบหน้าแบบฝึกหัด" className="flex-1" />
      </div>
      <AvatarStage player={player} clipId={q.word.id} label={`3D AVATAR · ${q.word.id}`} className="aspect-video rounded-btn" />
      <PlayerButtons player={player} halfOnly={halfOnly} />
      <p className="m-0 text-center text-base font-semibold">
        {halfOnly ? 'ท่านี้เป็นคำว่าอะไร (ดูแค่ครึ่งแรกของท่า)' : 'ท่ามือนี้หมายถึงคำใด'}
      </p>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3">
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
              {quiz.isCorrect ? '✓ ถูกต้อง เก่งมาก!' : `✕ ยังไม่ถูก คำตอบคือ “${q.word.th}”`}
            </span>
            <Button variant="dark" size="lg" onClick={quiz.next}>
              {quiz.isLast ? 'ดูผลคะแนน' : 'ข้อถัดไป'}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}

/** ดูคำ → ลองทำท่าเอง → กดดูเฉลย → ประเมินตัวเอง */
function MimicRound({ questions, onFinish }) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [results, setResults] = useState({});
  const word = questions[index].word;
  const player = useAvatarPlayer({ clipId: word.id });
  const isLast = index === questions.length - 1;

  const rate = (ok) => {
    const next = { ...results, [word.id]: ok };
    setResults(next);
    if (isLast) {
      const ids = Object.keys(next);
      onFinish({ score: ids.filter((id) => next[id]).length, total: ids.length, wrongIds: ids.filter((id) => !next[id]) });
    } else {
      setIndex(index + 1);
      setRevealed(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-4">
        <span className="whitespace-nowrap font-display text-[15px] font-semibold">
          ข้อ {index + 1}/{questions.length}
        </span>
        <ProgressBar value={((index + (revealed ? 1 : 0)) / questions.length) * 100} label="ความคืบหน้าแบบฝึกหัด" className="flex-1" />
      </div>
      <div className="flex flex-col items-center gap-1 py-3">
        <span className="text-[15px] text-ink-muted">ลองทำท่ามือของคำนี้</span>
        <h3 className="m-0 font-display text-[44px] font-bold">{word.th}</h3>
      </div>
      {!revealed ? (
        <Button variant="dark" size="lg" className="self-center" onClick={() => setRevealed(true)}>
          ทำท่าแล้ว ดูเฉลย
        </Button>
      ) : (
        <>
          <AvatarStage player={player} clipId={word.id} label={`3D AVATAR · ${word.id}`} className="aspect-video rounded-btn" />
          <PlayerButtons player={player} />
          <p className="m-0 text-center text-base font-semibold">ท่าของคุณตรงกับอวตารไหม</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button variant="soft" size="lg" onClick={() => rate(false)}>
              ✕ ยังไม่ตรง
            </Button>
            <Button size="lg" onClick={() => rate(true)}>
              ✓ ตรงแล้ว
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

/** หน้าต่างแบบฝึกหัดแนะนำ (เปิดจากการ์ดในหน้ารายการบทเรียน) */
export function ExerciseModal({ exercise, onClose }) {
  const { words: allWords } = useVocabList();
  const { recordQuizResult } = useProgress();
  const [round, setRound] = useState(0); // เปลี่ยนค่า = เริ่มชุดโจทย์ใหม่
  const [result, setResult] = useState(null);

  const questions = useMemo(
    () => buildQuestions(allWords.filter((w) => w.categoryId === exercise.categoryId), exercise.count),
    [allWords, exercise, round],
  );

  const finish = (r) => {
    setResult(r);
    recordQuizResult({ source: 'lessons', ...r });
  };
  const again = () => {
    setResult(null);
    setRound(round + 1);
  };

  return (
    <Modal open onClose={onClose} labelledBy="exercise-title">
      <div className="flex items-center justify-between gap-3">
        <h2 id="exercise-title" className="m-0 font-display text-xl font-semibold">
          {exercise.title}
        </h2>
        <IconButton label="ปิดแบบฝึกหัด" onClick={onClose}>
          ✕
        </IconButton>
      </div>

      {questions.length === 0 ? (
        <p className="m-0 text-base text-ink-muted">หมวดนี้ยังไม่มีคำศัพท์สำหรับทำแบบฝึกหัด</p>
      ) : result ? (
        <ResultPanel
          title="ทำครบแล้ว"
          className="py-8"
          actions={
            <>
              <Button variant="ghost" size="lg" onClick={onClose}>
                ปิด
              </Button>
              <Button variant="dark" size="lg" onClick={again}>
                ฝึกอีกครั้ง
              </Button>
            </>
          }
        >
          <p className="m-0 text-lg">
            {exercise.kind === 'mimic' ? `ทำท่าตรง ${result.score}` : `ตอบถูก ${result.score}`} จาก {result.total} ข้อ
          </p>
        </ResultPanel>
      ) : exercise.kind === 'mimic' ? (
        <MimicRound key={round} questions={questions} onFinish={finish} />
      ) : (
        <ChoiceRound key={round} questions={questions} halfOnly={exercise.kind === 'half-sign'} onFinish={finish} />
      )}
    </Modal>
  );
}
