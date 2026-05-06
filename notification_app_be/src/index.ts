import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Notification Backend Running"
  });
});

app.get("/notifications", (req, res) => {
  res.json([
    {
      id: 1,
      title: "Placement Drive",
      type: "Placement"
    },
    {
      id: 2,
      title: "Exam Schedule",
      type: "Academic"
    }
  ]);
});

const PORT = 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});