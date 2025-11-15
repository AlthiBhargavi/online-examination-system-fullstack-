import db from "../config/db.js";

export const getExams = (req, res) => {
  db.query("SELECT * FROM exams", (err, exams) => {
    if (err) return res.status(500).json(err);
    res.json(exams);
  });
};

export const getExamById = (req, res) => {
  const { id } = req.params;

  db.query("SELECT * FROM exams WHERE id = ?", [id], (err, exam) => {
    if (err || exam.length === 0) return res.status(404).json("Not found");

    db.query(
      "SELECT * FROM questions WHERE exam_id = ?",
      [id],
      (qErr, questions) => {
        if (qErr) return res.status(500).json(qErr);

        res.json({
          id: exam[0].id,
          title: exam[0].title,
          duration: exam[0].duration,
          questions,
        });
      }
    );
  });
};

export const submitExam = (req, res) => {
  const { examId, answers } = req.body;

  db.query(
    "SELECT * FROM questions WHERE exam_id = ?",
    [examId],
    (err, questions) => {
      if (err) return res.status(500).json(err);

      let score = 0;
      questions.forEach((q, i) => {
        if (q.answer === answers[i]) score++;
      });

      res.json({ score });
    }
  );
};
