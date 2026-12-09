require("dotenv/config");
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const { PrismaClient } = require("@prisma/client");
const { PrismaPg } = require("@prisma/adapter-pg");

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

// クライアントからアップロードされたファイルの保存先をuploads/にする
const upload = multer({ dest: "uploads/" });

const app = express();
app.use(cors({
  origin: process.env.FRONT_URL,
  methods: ["GET", "POST", "PUT", "DELETE"],
}));
// ブラウザからuploads/の画像を見られるようにする
app.use("/uploads", express.static("uploads"));
app.use(express.json());

// 全タスクの取得処理
app.get("/tasks", async (req, res) => {
  try {
    const allTasks = await prisma.task.findMany();
    const updatedTasks = allTasks.map((task) => {
      if (task.image_url) {
        task.image_url = `${process.env.SERVER_URL}/${task.image_url}`;
      } else {
        task.image_url = null;
      }
      return task;
    });
    res.json(updatedTasks);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "タスクの取得に失敗しました" });
  }
});

// 全ジャンルの取得処理
app.get("/genres", async (req, res) => {
  try {
    const allGenres = await prisma.genre.findMany();
    res.json(allGenres);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "ジャンルの取得に失敗しました" });
  }
});

// タスクの保存処理
app.post("/tasks", upload.single("image_url"), async (req, res) => {
  console.log("リクエストボディ", req.body);
  try {
    // アップロードした画像のパス。画像がなければnull
    const imagePath = req.file ? req.file.path : null;
    console.log("画像", req.file);
    const deadlineDate = new Date(req.body.deadlineDate);
    const savedData = await prisma.task.create({
      data: {
        ...req.body,
        image_url: imagePath,
        deadlineDate: deadlineDate,
        status: Number(req.body.status),
        genreId: Number(req.body.genreId),
      },
    });

    if (savedData.image_url) {
      savedData.image_url = `${process.env.SERVER_URL}/${savedData.image_url}`;
    } else {
      savedData.image_url = null;
    }

    res.json(savedData);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "タスクの保存に失敗しました" });
  }
});

// タスクの検索処理
app.get("/search", async (req, res) => {
  const query = req.query.q || "";

  try {
    // タイトルに検索キーワードを含むタスクを探す
    const tasks = await prisma.task.findMany({
      where: {
        name: {
          contains: query, // タイトルに検索キーワードを含む
          mode: "insensitive", // 大文字と小文字を区別しない
        },
      },
      orderBy: {
        deadlineDate: "desc", // 期限が遅い順に並べる
      },
    });

    const updatedTasks = tasks.map((task) => {
      if (task.image_url) {
        task.image_url = `${process.env.SERVER_URL}/${task.image_url}`;
      } else {
        task.image_url = null;
      }
      return task;
    });

    // 検索結果を返す
    res.json(updatedTasks);
  } catch (error) {
    console.error("検索処理に失敗しました:", error);
    res.status(500).json({ message: "検索処理に失敗しました" });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`listening on port ${process.env.PORT}`);
});
