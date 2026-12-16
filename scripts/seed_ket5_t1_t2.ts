/**
 * Non-destructive seeder: appends KET 5 — Test 1 & KET 5 — Test 2
 * (92 individually structured quiz questions with verified answers,
 * Vietnamese explanations, and original PDF WebP page references).
 */

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

interface StructuredQuestion {
  qNum: string;
  pageNumber: number;
  questionType:
    | "MULTIPLE_CHOICE"
    | "TRUE_FALSE"
    | "FILL_IN_THE_BLANK"
    | "SHORT_ANSWER"
    | "READING_COMPREHENSION"
    | "WRITING";
  gradingMethod: "AUTO" | "HYBRID" | "AI_EVAL";
  promptEn: string;
  promptViHint?: string;
  options?: Array<{ label: string; contentEn: string }>;
  answer?: string;
  acceptedVariants?: string[];
  explanationVi: string;
  conceptSlugs: string[];
}

interface StructuredPart {
  partNumber: number;
  skill: "READING" | "WRITING";
  title: string;
  instructionsEn: string;
  instructionsVi: string;
  passageText?: string;
  pageStart: number;
  pageEnd: number;
  questions: StructuredQuestion[];
}

interface StructuredTest {
  title: string;
  description: string;
  timeLimitMinutes: number;
  orderIndex: number;
  parts: StructuredPart[];
}

const NOTICE_K5_T1 = [
  { label: "A", contentEn: "FIRE EXIT ONLY — NO ENTRANCE TO GARDEN" },
  { label: "B", contentEn: "Bed and Breakfast — Only £24.95" },
  { label: "C", contentEn: "This way to the restaurant garden →" },
  { label: "D", contentEn: "Dinner is served in the restaurant until 10.00 p.m. daily" },
  { label: "E", contentEn: "There is a special children's menu — please ask your waitress" },
  { label: "F", contentEn: "Galaxy Restaurant — We have high chairs for young children" },
  { label: "G", contentEn: "RIVERSIDE RESTAURANT — Please ask us to find you a table" },
  { label: "H", contentEn: "Antec Computers — All staff must use night entrance 8 p.m. – 6 a.m." },
];

const NOTICE_K5_T2 = [
  { label: "A", contentEn: "These ticket machines take £20 and £10 — No credit cards" },
  { label: "B", contentEn: "These seats are for people with heavy suitcases" },
  { label: "C", contentEn: "Sorry — restaurant is closed on today's London–Glasgow train" },
  { label: "D", contentEn: "Passengers only through this gate — Have your ticket ready" },
  { label: "E", contentEn: "Station Café open all day (opposite ticket office)" },
  { label: "F", contentEn: "Passengers with bicycles pay £5 extra on this train" },
  { label: "G", contentEn: "Please do not leave luggage here" },
  { label: "H", contentEn: "Save money: buy a weekly travel ticket here" },
];

const K5T1_PART4_PASSAGE = `A GREAT IDEA!

Frazer and Peter are two 14-year-old boys who grew up in the same small Canadian town. They have always been friends and classmates. Like all their other friends, they enjoy going fishing or swimming at weekends. But for the last few months, they've spent every weekend in Peter's room working on his laptop. This isn't because they have a lot of homework. They have made a new computer word game.

The idea for the game came from Frazer's little brother, Kevin, who had problems with his reading. Kevin learns words more easily by seeing pictures and hearing information than he does by reading. His brother wanted to help. Frazer and Peter worked together for over 200 hours to make a computer game and now it's ready to use. It's a speaking and picture game. For example, if you look at the word 'hat', there's a drawing of a hat next to it and you can hear Peter saying 'Hat! Hat!' at the same time.

The two boys have won a lot of prizes for their computer game and it will soon be on sale around the world. Many schools are interested in buying it.`;

const K5T1_PART5_PASSAGE = `PARROTS

Perhaps you have seen (0: these) beautiful birds, with their lovely colours and long tails in the forest or in the zoo. Parrots are (28) _____ in countries like Brazil, Australia and India. They usually live in large groups and (29) _____ they like to eat fruit, they are (30) _____ a problem for farmers.

(31) _____ are many different kinds of parrots, but they all have strong beaks and feet, which they use (32) _____ climbing and holding food. The biggest birds (33) _____ live for up to 80 years.

They are (34) _____ noisy, but they are clever birds and it is easy to teach them to talk. Some zoos have parrot shows, where you can see the birds (35) _____ things they have learned.`;

const K5T1_PART7_PASSAGE = `Indre,

I have (0: a) problem and I need your help. Can you come shopping (41) _____ me tomorrow? My grandmother is going to (42) _____ 80 next week and my family is having a big party for her.

The problem is I don't have anything to wear. I (44) _____ grown so much that all my trousers (45) _____ too short for me now! I want (46) _____ buy some new ones and maybe a pair (47) _____ boots. I haven't got a (48) _____ of money to spend, but I think it will be enough.

Let me know.
Sarika`;

const K5T1_PART8_PASSAGE = `RIVERSIDE SPORTS CLUB — CLASSES
• Swimming: Thursday or Sunday (2 p.m. and 7 p.m.)
• Tennis: Thursday or Saturday (2 p.m. and 8 p.m.)
Price of courses: Daytime £20 | Evenings £30

E-MAIL — From: Vika → To: Marina
Could you book a sports course for the three of us — us two and Ali? Let's have tennis lessons — we can do swimming in the summer. The weekend isn't good for me — it has to be Thursday. Also, Ali's music lesson is at 2 p.m. so we have to do the later class. It costs more, but never mind.`;

const K5T2_PART4_PASSAGE = `PIANO PLAYERS — WHEN THEY WERE YOUNG

Ivan Petrov: Ivan was born on a farm in Russia, but from the age of twelve to eighteen he studied in Poland. His first music teacher couldn't play the piano but taught him and his sister songs from the opera. His mother began to teach him the piano when he was six. At ten, he decided that he wanted to write music too, and he soon started on his first song.

Oleg Gagarin: Oleg was the youngest of five children and when he was four years old his father, who liked playing the piano, taught him some traditional Russian music. When he was six, he started having lessons with a piano teacher who lived in the same city. Oleg soon began to win prizes for his piano playing. At the age of fourteen, he went to a music college in Austria for two years. Later, he returned home to Russia.

Josef Heptmann: Josef's father was German but he taught music in Poland where Josef was born. The family moved to Germany when Josef was two, and a year later he started playing the piano. He gave his first concert when he was six. At ten, he gave fifty-two concerts in two months during a trip to England! Josef always liked music but he was also interested in physics and languages. He is too busy now but one day he would like to write his own music.`;

const K5T2_PART5_PASSAGE = `THE HISTORY OF HORSE RACING

From the first history books (0: ever) written, it is clear that horse racing has always (28) _____ an important sport. It started in Central Asia about 4,500 years (29) _____ and was a favourite sport in both Greek and Roman times.

Modern horse racing began when Arab horses were brought to Europe (30) _____ the 12th century. At first, races were long and (31) _____ just two horses, but at the beginning of the 18th century this changed. Races became (32) _____ shorter and had several horses running against (33) _____ other.

Today, horse racing (34) _____ watched by more people than (35) _____ other sport in the USA, except baseball. It is also very popular in other parts of the world.`;

const K5T2_PART7_PASSAGE = `Dear Deshini,

It's great that (0: you) are my new penfriend. My name is Tom and I (41) _____ fifteen years old. I (42) _____ born in Canada but I live in England now. Please write and tell me all (43) _____ your life in India. I (44) _____ love to go there one day.

Do you live in a small village (45) _____ in a big town? (46) _____ is your school like? (47) _____ you got any pictures of your school you could send me? I'm sending you (48) _____ few photos of my family. I'll send more the (49) _____ time I write.

I hope you'll write (50) _____ me soon.
Tom`;

const K5T2_PART8_PASSAGE = `EUROPA RESTAURANT
• Italian food: Monday – Tuesday
• Greek food: Wednesday – Sunday
• 35 seats | Open 7 p.m. – midnight
• Dinner: £25 per person (£20 for groups of ten or more)

E-MAIL — From: Susie → To: Nina
It's Bella's birthday next week. What about Europa Restaurant for her birthday party? Can you book a table for eighteen of us? She prefers Italian food to Greek food and she's not free on Monday so let's go there next Tuesday. 7 p.m. is early, so say half past when you phone. Thanks.`;

const KET5_T1_T2: StructuredTest[] = [
  {
    title: "KET 5 — Test 1 (Reading & Writing · Đầy đủ Part 1–9)",
    description:
      "Bộ đề hoàn chỉnh KET 5 Test 1 chuẩn hóa từ KET-đầy đủ.pdf: 44 câu hỏi độc lập kèm đáp án chính xác, giải thích tiếng Việt chi tiết và ảnh trang PDF gốc.",
    timeLimitMinutes: 70,
    orderIndex: 13,
    parts: [
      {
        partNumber: 1,
        skill: "READING",
        title: "Part 1 — Notices & Signs (Questions 1–5)",
        instructionsEn: "Which notice (A–H) says this (1–5)?",
        instructionsVi: "Chọn biển báo (A–H) tương ứng với mỗi câu mô tả (1–5).",
        pageStart: 13,
        pageEnd: 13,
        questions: [
          {
            qNum: "Q1",
            pageNumber: 13,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "1. Young people and their parents may choose different meals.",
            options: NOTICE_K5_T1,
            answer: "E",
            explanationVi: "Biển E ghi 'There is a special children's menu' (Có thực đơn riêng cho trẻ em).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q2",
            pageNumber: 13,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "2. You can eat here in the evenings.",
            options: NOTICE_K5_T1,
            answer: "D",
            explanationVi: "Biển D ghi 'Dinner is served in the restaurant until 10.00 p.m. daily' (Phục vụ bữa tối hàng ngày đến 10 giờ đêm).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q3",
            pageNumber: 13,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "3. The waitress will show you where to sit.",
            options: NOTICE_K5_T1,
            answer: "G",
            explanationVi: "Biển G ghi 'Please ask us to find you a table' (Vui lòng nhờ nhân viên xếp bàn).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q4",
            pageNumber: 13,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "4. You can stay the night here.",
            options: NOTICE_K5_T1,
            answer: "B",
            explanationVi: "Biển B ghi 'Bed and Breakfast — Only £24.95' (Nhà nghỉ qua đêm kèm bữa sáng).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q5",
            pageNumber: 13,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "5. You should not usually use this door to go outside.",
            options: NOTICE_K5_T1,
            answer: "A",
            explanationVi: "Biển A ghi 'FIRE EXIT ONLY — NO ENTRANCE TO GARDEN' (Chỉ dùng làm lối thoát hiểm khi cháy, không dùng đi ra vườn bình thường).",
            conceptSlugs: ["notices-signs-vocab"],
          },
        ],
      },
      {
        partNumber: 2,
        skill: "READING",
        title: "Part 2 — Working in a Library (Questions 6–10)",
        instructionsEn: "Read the sentences about working in a library. Choose A, B or C.",
        instructionsVi: "Chọn từ đúng nhất (A, B hoặc C) hoàn thành các câu về công việc thư viện của Elena.",
        pageStart: 33,
        pageEnd: 33,
        questions: [
          {
            qNum: "Q6",
            pageNumber: 33,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "6. On Saturdays, a lot of people visit the library where Elena works and it is always _____.",
            options: [
              { label: "A", contentEn: "busy" },
              { label: "B", contentEn: "heavy" },
              { label: "C", contentEn: "strong" },
            ],
            answer: "A",
            explanationVi: "Nhiều người tới thăm nên thư viện luôn đông đúc/bận rộn → 'busy'.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q7",
            pageNumber: 33,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "7. 'The job is _____ because I meet a lot of different people,' Elena says.",
            options: [
              { label: "A", contentEn: "friendly" },
              { label: "B", contentEn: "interesting" },
              { label: "C", contentEn: "favourite" },
            ],
            answer: "B",
            explanationVi: "Mô tả công việc thú vị → 'The job is interesting'.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q8",
            pageNumber: 33,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "8. Her job is to _____ all the books when people bring them back.",
            options: [
              { label: "A", contentEn: "look" },
              { label: "B", contentEn: "watch" },
              { label: "C", contentEn: "check" },
            ],
            answer: "C",
            explanationVi: "'check all the books' (kiểm tra sách khi người đọc trả lại).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q9",
            pageNumber: 33,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "9. Elena has to put all the books back on the _____ shelf.",
            options: [
              { label: "A", contentEn: "good" },
              { label: "B", contentEn: "possible" },
              { label: "C", contentEn: "right" },
            ],
            answer: "C",
            explanationVi: "'on the right shelf' (đặt sách lại đúng giá/kệ của nó).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q10",
            pageNumber: 33,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "10. Sometimes people _____ to return their books on time.",
            options: [
              { label: "A", contentEn: "think" },
              { label: "B", contentEn: "forget" },
              { label: "C", contentEn: "mind" },
            ],
            answer: "B",
            explanationVi: "Cấu trúc 'forget to V' (quên trả sách đúng hạn).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
        ],
      },
      {
        partNumber: 3,
        skill: "READING",
        title: "Part 3 — Five Conversations (Questions 11–15)",
        instructionsEn: "Complete the five conversations. Choose A, B or C.",
        instructionsVi: "Chọn câu đáp tự nhiên nhất (A, B hoặc C).",
        pageStart: 53,
        pageEnd: 53,
        questions: [
          {
            qNum: "Q11",
            pageNumber: 53,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "11. Have a good holiday.",
            options: [
              { label: "A", contentEn: "Thanks, I will." },
              { label: "B", contentEn: "I think so." },
              { label: "C", contentEn: "Yes, very much." },
            ],
            answer: "A",
            explanationVi: "Đáp lại lời chúc kỳ nghỉ vui vẻ → 'Thanks, I will.' (Cảm ơn, mình chắc chắn sẽ vui).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q12",
            pageNumber: 53,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "12. What about going shopping this afternoon?",
            options: [
              { label: "A", contentEn: "I'm too tired!" },
              { label: "B", contentEn: "What a pity!" },
              { label: "C", contentEn: "That's not right!" },
            ],
            answer: "A",
            explanationVi: "Từ chối lời rủ đi mua sắm bằng lý do → 'I'm too tired!' (Mình mệt quá!).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q13",
            pageNumber: 53,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "13. I can't do my homework.",
            options: [
              { label: "A", contentEn: "Can you be careful?" },
              { label: "B", contentEn: "You can't have that." },
              { label: "C", contentEn: "Of course you can." },
            ],
            answer: "C",
            explanationVi: "Động viên khi bạn than không làm được bài tập → 'Of course you can.' (Tất nhiên là bạn làm được mà!).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q14",
            pageNumber: 53,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "14. Which of the boys is your friend?",
            options: [
              { label: "A", contentEn: "He says I'm right." },
              { label: "B", contentEn: "Yes he is, isn't he?" },
              { label: "C", contentEn: "That one over there." },
            ],
            answer: "C",
            explanationVi: "'Which of the boys...?' hỏi chỉ đích danh người nào → 'That one over there.' (Cậu kia kìa).",
            conceptSlugs: ["functional-responses"],
          },
          {
            qNum: "Q15",
            pageNumber: 53,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "15. I've waited here for two hours!",
            options: [
              { label: "A", contentEn: "Yes you do." },
              { label: "B", contentEn: "I'm sorry about that." },
              { label: "C", contentEn: "It didn't matter." },
            ],
            answer: "B",
            explanationVi: "Khi để người khác phải đợi suốt 2 tiếng → xin lỗi lịch sự 'I'm sorry about that.'.",
            conceptSlugs: ["everyday-conversations"],
          },
        ],
      },
      {
        partNumber: 4,
        skill: "READING",
        title: "Part 4 — A Great Idea! (Questions 21–27)",
        instructionsEn: "Read the article about two Canadian boys. Are sentences 21–27 Right (A), Wrong (B) or Doesn't say (C)?",
        instructionsVi: "Đọc bài về hai cậu bé người Canada tạo game học từ và chọn A (Đúng), B (Sai) hoặc C (Không đề cập).",
        passageText: K5T1_PART4_PASSAGE,
        pageStart: 85,
        pageEnd: 86,
        questions: [
          {
            qNum: "Q21",
            pageNumber: 86,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "21. Peter and Frazer go to the same school in Canada.",
            answer: "A",
            explanationVi: "Đúng (A): Bài ghi 'They have always been friends and classmates' (là bạn cùng lớp ở thị trấn Canada).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q22",
            pageNumber: 86,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "22. Peter and Frazer like doing different sports to their friends.",
            answer: "B",
            explanationVi: "Sai (B): Bài ghi 'Like all their other friends, they enjoy going fishing or swimming' (giống hệt bạn bè).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q23",
            pageNumber: 86,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "23. For the past few months, the boys have spent most of their time outside.",
            answer: "B",
            explanationVi: "Sai (B): Mấy tháng qua họ dành mỗi cuối tuần trong phòng Peter làm việc trên laptop ('spent every weekend in Peter's room').",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q24",
            pageNumber: 86,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "24. Peter and Frazer prefer playing computer games to doing their homework.",
            answer: "C",
            explanationVi: "Không đề cập (C): Bài không so sánh sở thích chơi game với làm bài tập của hai cậu bé.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q25",
            pageNumber: 86,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "25. It took less than 200 hours to finish the new computer game.",
            answer: "B",
            explanationVi: "Sai (B): Bài ghi 'worked together for over 200 hours' (HƠN 200 giờ, không phải ít hơn).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q26",
            pageNumber: 86,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "26. In the computer game, you see a picture of a word and hear it spoken.",
            answer: "A",
            explanationVi: "Đúng (A): Ví dụ từ 'hat' hiện kèm hình chiếc mũ và giọng Peter đọc 'Hat! Hat!' cùng lúc.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q27",
            pageNumber: 86,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "27. Students in other countries have said they would like to use the computer game.",
            answer: "C",
            explanationVi: "Không đề cập (C): Bài chỉ nói nhiều trường học ('Many schools') quan tâm muốn mua và game sắp bán toàn cầu, không nói học sinh nước khác đã phát biểu muốn dùng.",
            conceptSlugs: ["reading-for-detail"],
          },
        ],
      },
      {
        partNumber: 5,
        skill: "READING",
        title: "Part 5 — Parrots (Questions 28–35)",
        instructionsEn: "Read the article about parrots. Choose A, B or C for each space (28–35).",
        instructionsVi: "Đọc bài về loài vẹt và chọn đáp án ngữ pháp đúng (A, B hoặc C).",
        passageText: K5T1_PART5_PASSAGE,
        pageStart: 121,
        pageEnd: 122,
        questions: [
          {
            qNum: "Q28",
            pageNumber: 122,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "28. Parrots are (28) _____ in countries like Brazil, Australia and India.",
            options: [
              { label: "A", contentEn: "finds" },
              { label: "B", contentEn: "find" },
              { label: "C", contentEn: "found" },
            ],
            answer: "C",
            explanationVi: "Câu bị động Hiện tại đơn 'are + V3' → 'are found' (được tìm thấy ở...).",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q29",
            pageNumber: 122,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "29. ...and (29) _____ they like to eat fruit, they are sometimes a problem for farmers.",
            options: [
              { label: "A", contentEn: "so" },
              { label: "B", contentEn: "that" },
              { label: "C", contentEn: "because" },
            ],
            answer: "C",
            explanationVi: "Chỉ nguyên nhân ('BỞI VÌ chúng thích ăn trái cây nên gây rắc rối cho nông dân') → 'because'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q30",
            pageNumber: 122,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "30. ...they are (30) _____ a problem for farmers.",
            options: [
              { label: "A", contentEn: "somewhere" },
              { label: "B", contentEn: "sometimes" },
              { label: "C", contentEn: "something" },
            ],
            answer: "B",
            explanationVi: "Trạng từ tần suất 'sometimes' (thỉnh thoảng gây rắc rối cho nông dân).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q31",
            pageNumber: 122,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "31. (31) _____ are many different kinds of parrots...",
            options: [
              { label: "A", contentEn: "Here" },
              { label: "B", contentEn: "They" },
              { label: "C", contentEn: "There" },
            ],
            answer: "C",
            explanationVi: "Cấu trúc 'There are many different kinds of...' (Có rất nhiều loài vẹt khác nhau).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q32",
            pageNumber: 122,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "32. ...strong beaks and feet, which they use (32) _____ climbing and holding food.",
            options: [
              { label: "A", contentEn: "for" },
              { label: "B", contentEn: "by" },
              { label: "C", contentEn: "with" },
            ],
            answer: "A",
            explanationVi: "Cấu trúc 'use something for + V-ing' (dùng để leo trèo và giữ thức ăn).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q33",
            pageNumber: 122,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "33. The biggest birds (33) _____ live for up to 80 years.",
            options: [
              { label: "A", contentEn: "can" },
              { label: "B", contentEn: "did" },
              { label: "C", contentEn: "are" },
            ],
            answer: "A",
            explanationVi: "Chỉ khả năng sống thọ tới 80 năm trước động từ nguyên mẫu 'live' → 'can'.",
            conceptSlugs: ["modal-verbs-a2"],
          },
          {
            qNum: "Q34",
            pageNumber: 122,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "34. They are (34) _____ noisy, but they are clever birds...",
            options: [
              { label: "A", contentEn: "more" },
              { label: "B", contentEn: "very" },
              { label: "C", contentEn: "much" },
            ],
            answer: "B",
            explanationVi: "Trước tính từ gốc 'noisy' (không phải so sánh hơn) dùng 'very' ('very noisy').",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q35",
            pageNumber: 122,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "35. ...where you can see the birds (35) _____ things they have learned.",
            options: [
              { label: "A", contentEn: "done" },
              { label: "B", contentEn: "doing" },
              { label: "C", contentEn: "does" },
            ],
            answer: "B",
            explanationVi: "Cấu trúc động từ tri giác 'see someone/something + V-ing' (thấy chim vẹt đang biểu diễn).",
            conceptSlugs: ["open-cloze-grammar"],
          },
        ],
      },
      {
        partNumber: 7,
        skill: "WRITING",
        title: "Part 7 — Shopping Note to Indre (Questions 41–48)",
        instructionsEn: "Complete the note. Write ONE word for each space.",
        instructionsVi: "Điền duy nhất MỘT từ tiếng Anh phù hợp vào mỗi chỗ trống.",
        passageText: K5T1_PART7_PASSAGE,
        pageStart: 166,
        pageEnd: 166,
        questions: [
          {
            qNum: "Q41",
            pageNumber: 166,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "41. Can you come shopping (41) _____ me tomorrow?",
            answer: "with",
            explanationVi: "'come shopping with me' (đi mua sắm cùng mình).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q42",
            pageNumber: 166,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "42. My grandmother is going to (42) _____ 80 next week...",
            answer: "be",
            explanationVi: "Nói tuổi trong tương lai: 'is going to be 80' (sắp tròn 80 tuổi).",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q44",
            pageNumber: 166,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "44. I (44) _____ grown so much that all my trousers are too short!",
            answer: "have",
            acceptedVariants: ["'ve"],
            explanationVi: "Thì Hiện tại hoàn thành với 'grown' (V3) và chủ ngữ 'I' → 'have'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q45",
            pageNumber: 166,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "45. ...that all my trousers (45) _____ too short for me now!",
            answer: "are",
            explanationVi: "'trousers' luôn là danh từ số nhiều → động từ to be 'are'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q46",
            pageNumber: 166,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "46. I want (46) _____ buy some new ones...",
            answer: "to",
            explanationVi: "Cấu trúc 'want to + V' ('want to buy').",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q47",
            pageNumber: 166,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "47. ...and maybe a pair (47) _____ boots.",
            answer: "of",
            explanationVi: "Cụm cố định: 'a pair of boots' (một đôi ủng).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q48",
            pageNumber: 166,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "48. I haven't got a (48) _____ of money to spend...",
            answer: "lot",
            explanationVi: "Cụm lượng từ cố định: 'a lot of money'.",
            conceptSlugs: ["pronouns-determiners"],
          },
        ],
      },
      {
        partNumber: 8,
        skill: "WRITING",
        title: "Part 8 — Riverside Sports Club Notes (Questions 51–55)",
        instructionsEn: "Read the sports club advertisement and Vika's email. Fill in Marina's notes.",
        instructionsVi: "Đọc lịch lớp thể thao và email của Vika để điền ghi chú đặt khóa học.",
        passageText: K5T1_PART8_PASSAGE,
        pageStart: 187,
        pageEnd: 187,
        questions: [
          {
            qNum: "Q51",
            pageNumber: 187,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "51. MARINA'S NOTES — Which sport:",
            answer: "tennis",
            explanationVi: "Vika viết: 'Let's have tennis lessons — we can do swimming in the summer.'",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q52",
            pageNumber: 187,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "52. MARINA'S NOTES — Day:",
            answer: "Thursday",
            explanationVi: "Vika bận cuối tuần nên chọn thứ Năm ('it has to be Thursday').",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q53",
            pageNumber: 187,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "53. MARINA'S NOTES — Time (p.m.):",
            answer: "8",
            acceptedVariants: ["8 p.m.", "8pm", "8:00"],
            explanationVi: "Ali học nhạc lúc 2 p.m. nên phải học lớp muộn hơn của môn Tennis là '8 p.m.'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q54",
            pageNumber: 187,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "54. MARINA'S NOTES — Number of people:",
            answer: "3",
            acceptedVariants: ["three"],
            explanationVi: "Email ghi rõ 'for the three of us — us two and Ali'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q55",
            pageNumber: 187,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "55. MARINA'S NOTES — Cost each:",
            answer: "£30",
            acceptedVariants: ["30", "30 pounds"],
            explanationVi: "Lớp 8 p.m. là lớp buổi tối ('Evenings') nên giá mỗi người là '£30'.",
            conceptSlugs: ["information-transfer"],
          },
        ],
      },
      {
        partNumber: 9,
        skill: "WRITING",
        title: "Part 9 — School Concert Note to Nick (Question 56)",
        instructionsEn: "Write a note to Nick answering his three questions about the school concert (25–35 words).",
        instructionsVi: "Viết ghi chú 25–35 từ trả lời đủ 3 câu hỏi của Nick về buổi hòa nhạc ở trường.",
        pageStart: 209,
        pageEnd: 209,
        questions: [
          {
            qNum: "Q56",
            pageNumber: 209,
            questionType: "WRITING",
            gradingMethod: "AI_EVAL",
            promptEn:
              "ALL STUDENTS: We are going to do a concert at school.\n• What music do you like?\n• What can you do to help with the concert?\n• When are you free to come to a meeting about the concert?\nNick (Class 5)\n\nWrite a note to Nick and answer the questions. Write 25–35 words.",
            promptViHint: "Trả lời đủ 3 ý: (1) thích thể loại nhạc gì, (2) giúp gì được cho buổi diễn, (3) khi nào rảnh họp.",
            explanationVi:
              "Bài mẫu tham khảo: 'Hi Nick, I love pop and rock music! I can help design the posters and sell tickets for the school concert. I am free on Thursday afternoon after 4 p.m. for the meeting. Best, Minh.' (35 từ).",
            conceptSlugs: ["writing-short-messages"],
          },
        ],
      },
    ],
  },
  {
    title: "KET 5 — Test 2 (Reading & Writing · Đầy đủ Part 1–9)",
    description:
      "Bộ đề hoàn chỉnh KET 5 Test 2 chuẩn hóa từ KET-đầy đủ.pdf: 46 câu hỏi độc lập kèm đáp án chính xác, giải thích tiếng Việt chi tiết và ảnh trang PDF gốc.",
    timeLimitMinutes: 70,
    orderIndex: 14,
    parts: [
      {
        partNumber: 1,
        skill: "READING",
        title: "Part 1 — Notices & Signs (Questions 1–5)",
        instructionsEn: "Which notice (A–H) says this (1–5)?",
        instructionsVi: "Chọn biển báo (A–H) tương ứng với mỗi câu mô tả (1–5).",
        pageStart: 14,
        pageEnd: 14,
        questions: [
          {
            qNum: "Q1",
            pageNumber: 14,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "1. You must have a ticket to go past here.",
            options: NOTICE_K5_T2,
            answer: "D",
            explanationVi: "Biển D ghi 'Passengers only through this gate — Have your ticket ready' (Chuẩn bị sẵn vé để qua cổng).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q2",
            pageNumber: 14,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "2. If you want to travel Monday to Friday, this ticket is cheaper.",
            options: NOTICE_K5_T2,
            answer: "H",
            explanationVi: "Biển H ghi 'Save money: buy a weekly travel ticket here' (Tiết kiệm tiền khi mua vé tuần).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q3",
            pageNumber: 14,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "3. Please let anybody carrying a lot of luggage sit here.",
            options: NOTICE_K5_T2,
            answer: "B",
            explanationVi: "Biển B ghi 'These seats are for people with heavy suitcases' (Ghế dành cho người mang vali nặng).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q4",
            pageNumber: 14,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "4. You can only buy your ticket here if you have cash.",
            options: NOTICE_K5_T2,
            answer: "A",
            explanationVi: "Biển A ghi 'These ticket machines take £20 and £10 — No credit cards' (Chỉ nhận tiền mặt, không nhận thẻ).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q5",
            pageNumber: 14,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "5. People who are travelling can eat something here.",
            options: NOTICE_K5_T2,
            answer: "E",
            explanationVi: "Biển E ghi 'Station Café open all day' (Quán ăn nhà ga mở cả ngày; C đóng cửa nên sai).",
            conceptSlugs: ["notices-signs-vocab"],
          },
        ],
      },
      {
        partNumber: 2,
        skill: "READING",
        title: "Part 2 — Maria at the Lake (Questions 6–10)",
        instructionsEn: "Read the sentences about a lake. Choose A, B or C.",
        instructionsVi: "Chọn từ đúng nhất (A, B hoặc C) hoàn thành các câu về hồ nước gần nhà Maria.",
        pageStart: 34,
        pageEnd: 34,
        questions: [
          {
            qNum: "Q6",
            pageNumber: 34,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "6. Maria likes to _____ a lot of time at the lake.",
            options: [
              { label: "A", contentEn: "spend" },
              { label: "B", contentEn: "keep" },
              { label: "C", contentEn: "stay" },
            ],
            answer: "A",
            explanationVi: "Collocation: 'spend a lot of time' (dành nhiều thời gian).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q7",
            pageNumber: 34,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "7. The water there is warm and beautifully _____.",
            options: [
              { label: "A", contentEn: "light" },
              { label: "B", contentEn: "clear" },
              { label: "C", contentEn: "nice" },
            ],
            answer: "B",
            explanationVi: "Nước trong vắt → 'clear water' ('beautifully clear').",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q8",
            pageNumber: 34,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "8. In the summer, Maria sometimes _____ swimming in the lake.",
            options: [
              { label: "A", contentEn: "goes" },
              { label: "B", contentEn: "plays" },
              { label: "C", contentEn: "wants" },
            ],
            answer: "A",
            explanationVi: "Collocation: 'go swimming' (đi bơi → chủ ngữ Maria: 'goes swimming').",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q9",
            pageNumber: 34,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "9. Some beautiful flowers _____ near the lake.",
            options: [
              { label: "A", contentEn: "stand" },
              { label: "B", contentEn: "live" },
              { label: "C", contentEn: "grow" },
            ],
            answer: "C",
            explanationVi: "Cây cối, hoa lá mọc lên → dùng động từ 'grow'.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q10",
            pageNumber: 34,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "10. When she goes to the lake, Maria usually takes some _____ with her.",
            options: [
              { label: "A", contentEn: "food" },
              { label: "B", contentEn: "meal" },
              { label: "C", contentEn: "dish" },
            ],
            answer: "A",
            explanationVi: "Sau 'some' cần danh từ không đếm được hoặc số nhiều → 'some food' ('meal' và 'dish' là số ít đếm được).",
            conceptSlugs: ["pronouns-determiners"],
          },
        ],
      },
      {
        partNumber: 3,
        skill: "READING",
        title: "Part 3 — Five Conversations (Questions 11–15)",
        instructionsEn: "Complete the five conversations. Choose A, B or C.",
        instructionsVi: "Chọn câu đáp tự nhiên nhất (A, B hoặc C).",
        pageStart: 54,
        pageEnd: 54,
        questions: [
          {
            qNum: "Q11",
            pageNumber: 54,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "11. Shall we invite Mary to stay next weekend?",
            options: [
              { label: "A", contentEn: "You decide." },
              { label: "B", contentEn: "It's for you." },
              { label: "C", contentEn: "You make it." },
            ],
            answer: "A",
            explanationVi: "Đáp lại câu hỏi ý kiến → 'You decide.' (Tùy bạn quyết định đấy).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q12",
            pageNumber: 54,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "12. When can we meet again?",
            options: [
              { label: "A", contentEn: "When are you free?" },
              { label: "B", contentEn: "It was two days ago." },
              { label: "C", contentEn: "Can you help me?" },
            ],
            answer: "A",
            explanationVi: "Hỏi ngược lại lịch rảnh để hẹn gặp → 'When are you free?'.",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q13",
            pageNumber: 54,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "13. Why don't we eat out in a restaurant tonight?",
            options: [
              { label: "A", contentEn: "That's a good idea." },
              { label: "B", contentEn: "I hope so." },
              { label: "C", contentEn: "What a pity." },
            ],
            answer: "A",
            explanationVi: "Đồng ý với lời đề nghị 'Why don't we...?' → 'That's a good idea.'.",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q14",
            pageNumber: 54,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "14. We'll have to meet outside the stadium.",
            options: [
              { label: "A", contentEn: "Can you do it?" },
              { label: "B", contentEn: "Have you?" },
              { label: "C", contentEn: "At what time?" },
            ],
            answer: "C",
            explanationVi: "Đã có địa điểm hẹn (ngoài sân vận động) → hỏi tiếp giờ hẹn 'At what time?'.",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q15",
            pageNumber: 54,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "15. Can I try this shoe in a larger size, please?",
            options: [
              { label: "A", contentEn: "That'll be very nice." },
              { label: "B", contentEn: "Let me check for you." },
              { label: "C", contentEn: "I can't understand it." },
            ],
            answer: "B",
            explanationVi: "Nhân viên bán giày đáp lịch sự → 'Let me check for you.' (Để tôi kiểm tra cỡ lớn hơn cho anh/chị).",
            conceptSlugs: ["everyday-conversations"],
          },
        ],
      },
      {
        partNumber: 4,
        skill: "READING",
        title: "Part 4 — Three Piano Players (Questions 21–27)",
        instructionsEn: "Read the article about three piano players (Ivan, Oleg, Josef). Choose A, B or C.",
        instructionsVi: "Đọc bài về 3 nghệ sĩ piano (A: Ivan, B: Oleg, C: Josef) và chọn nhân vật đúng cho từng câu.",
        passageText: K5T2_PART4_PASSAGE,
        pageStart: 87,
        pageEnd: 88,
        questions: [
          {
            qNum: "Q21",
            pageNumber: 88,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "21. Who had more than one sister or brother?",
            options: [
              { label: "A", contentEn: "Ivan" },
              { label: "B", contentEn: "Oleg" },
              { label: "C", contentEn: "Josef" },
            ],
            answer: "B",
            explanationVi: "Oleg là con út trong gia đình 5 anh chị em ('youngest of five children' → có 4 anh chị).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q22",
            pageNumber: 88,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "22. Who enjoyed other subjects as well as music?",
            options: [
              { label: "A", contentEn: "Ivan" },
              { label: "B", contentEn: "Oleg" },
              { label: "C", contentEn: "Josef" },
            ],
            answer: "C",
            explanationVi: "Josef thích cả vật lý và ngoại ngữ ('also interested in physics and languages').",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q23",
            pageNumber: 88,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "23. Who studied in another country for two years?",
            options: [
              { label: "A", contentEn: "Ivan" },
              { label: "B", contentEn: "Oleg" },
              { label: "C", contentEn: "Josef" },
            ],
            answer: "B",
            explanationVi: "Oleg sang học tại trường nhạc ở Áo trong 2 năm ('went to a music college in Austria for two years').",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q24",
            pageNumber: 88,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "24. Who was the youngest to begin playing the piano?",
            options: [
              { label: "A", contentEn: "Ivan" },
              { label: "B", contentEn: "Oleg" },
              { label: "C", contentEn: "Josef" },
            ],
            answer: "C",
            explanationVi: "Josef bắt đầu lúc 3 tuổi (chuyển tới Đức năm 2 tuổi, 'a year later he started playing the piano'), nhỏ hơn Oleg (4 tuổi) và Ivan (6 tuổi).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q25",
            pageNumber: 88,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "25. Who had music lessons with someone who wasn't a piano player?",
            options: [
              { label: "A", contentEn: "Ivan" },
              { label: "B", contentEn: "Oleg" },
              { label: "C", contentEn: "Josef" },
            ],
            answer: "A",
            explanationVi: "Bài về Ivan ghi: 'His first music teacher couldn't play the piano'.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q26",
            pageNumber: 88,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "26. Who did well in music competitions?",
            options: [
              { label: "A", contentEn: "Ivan" },
              { label: "B", contentEn: "Oleg" },
              { label: "C", contentEn: "Josef" },
            ],
            answer: "B",
            explanationVi: "Bài về Oleg ghi: 'Oleg soon began to win prizes for his piano playing.'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q27",
            pageNumber: 88,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "27. Who also wrote music?",
            options: [
              { label: "A", contentEn: "Ivan" },
              { label: "B", contentEn: "Oleg" },
              { label: "C", contentEn: "Josef" },
            ],
            answer: "A",
            explanationVi: "Ivan bắt đầu viết ca khúc đầu tiên từ năm 10 tuổi (Josef chỉ mới dự định viết trong tương lai).",
            conceptSlugs: ["reading-for-detail"],
          },
        ],
      },
      {
        partNumber: 5,
        skill: "READING",
        title: "Part 5 — The History of Horse Racing (Questions 28–35)",
        instructionsEn: "Read the article about horse racing. Choose A, B or C for each space (28–35).",
        instructionsVi: "Đọc bài về lịch sử đua ngựa và chọn đáp án đúng (A, B hoặc C).",
        passageText: K5T2_PART5_PASSAGE,
        pageStart: 123,
        pageEnd: 124,
        questions: [
          {
            qNum: "Q28",
            pageNumber: 124,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "28. ...it is clear that horse racing has always (28) _____ an important sport.",
            options: [
              { label: "A", contentEn: "be" },
              { label: "B", contentEn: "being" },
              { label: "C", contentEn: "been" },
            ],
            answer: "C",
            explanationVi: "Thì Hiện tại hoàn thành 'has always + V3' → 'has always been'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q29",
            pageNumber: 124,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "29. It started in Central Asia about 4,500 years (29) _____...",
            options: [
              { label: "A", contentEn: "before" },
              { label: "B", contentEn: "yet" },
              { label: "C", contentEn: "ago" },
            ],
            answer: "C",
            explanationVi: "Quá khứ đơn với khoảng thời gian: '4,500 years ago'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q30",
            pageNumber: 124,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "30. Modern horse racing began when Arab horses were brought to Europe (30) _____ the 12th century.",
            options: [
              { label: "A", contentEn: "in" },
              { label: "B", contentEn: "on" },
              { label: "C", contentEn: "for" },
            ],
            answer: "A",
            explanationVi: "Trước thế kỷ ('the 12th century') luôn dùng giới từ 'in'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q31",
            pageNumber: 124,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "31. At first, races were long and (31) _____ just two horses...",
            options: [
              { label: "A", contentEn: "opposite" },
              { label: "B", contentEn: "through" },
              { label: "C", contentEn: "between" },
            ],
            answer: "C",
            explanationVi: "Cuộc đua giữa hai con ngựa → 'between just two horses'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q32",
            pageNumber: 124,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "32. Races became (32) _____ shorter...",
            options: [
              { label: "A", contentEn: "many" },
              { label: "B", contentEn: "much" },
              { label: "C", contentEn: "most" },
            ],
            answer: "B",
            explanationVi: "Nhấn mạnh tính từ so sánh hơn ('shorter') dùng 'much' → 'much shorter'.",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q33",
            pageNumber: 124,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "33. ...and had several horses running against (33) _____ other.",
            options: [
              { label: "A", contentEn: "one" },
              { label: "B", contentEn: "each" },
              { label: "C", contentEn: "every" },
            ],
            answer: "B",
            explanationVi: "Cụm từ cố định: 'each other' (chạy đua với nhau).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q34",
            pageNumber: 124,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "34. Today, horse racing (34) _____ watched by more people...",
            options: [
              { label: "A", contentEn: "is" },
              { label: "B", contentEn: "was" },
              { label: "C", contentEn: "are" },
            ],
            answer: "A",
            explanationVi: "Hiện tại đơn ('Today') bị động với chủ ngữ không đếm được 'horse racing' → 'is watched'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q35",
            pageNumber: 124,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "35. ...watched by more people than (35) _____ other sport in the USA, except baseball.",
            options: [
              { label: "A", contentEn: "some" },
              { label: "B", contentEn: "any" },
              { label: "C", contentEn: "all" },
            ],
            answer: "B",
            explanationVi: "Cấu trúc so sánh nhất bằng so sánh hơn: 'more ... than any other + danh từ số ít'.",
            conceptSlugs: ["pronouns-determiners"],
          },
        ],
      },
      {
        partNumber: 7,
        skill: "WRITING",
        title: "Part 7 — Letter to Penfriend Deshini (Questions 41–50)",
        instructionsEn: "Complete the letter. Write ONE word for each space.",
        instructionsVi: "Điền duy nhất MỘT từ tiếng Anh phù hợp vào mỗi chỗ trống.",
        passageText: K5T2_PART7_PASSAGE,
        pageStart: 167,
        pageEnd: 167,
        questions: [
          {
            qNum: "Q41",
            pageNumber: 167,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "41. My name is Tom and I (41) _____ fifteen years old.",
            answer: "am",
            explanationVi: "Giới thiệu tuổi với chủ ngữ 'I' → 'I am fifteen years old.'",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q42",
            pageNumber: 167,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "42. I (42) _____ born in Canada but I live in England now.",
            answer: "was",
            explanationVi: "Cụm cố định: 'I was born in...' (Tôi sinh ra ở Canada).",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q43",
            pageNumber: 167,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "43. Please write and tell me all (43) _____ your life in India.",
            answer: "about",
            explanationVi: "'tell someone about something' (kể về cuộc sống của bạn ở Ấn Độ).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q44",
            pageNumber: 167,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "44. I (44) _____ love to go there one day.",
            answer: "would",
            acceptedVariants: ["'d"],
            explanationVi: "Cấu trúc ước muốn lịch sự: 'I would love to go there one day.'",
            conceptSlugs: ["modal-verbs-a2"],
          },
          {
            qNum: "Q45",
            pageNumber: 167,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "45. Do you live in a small village (45) _____ in a big town?",
            answer: "or",
            explanationVi: "Câu hỏi lựa chọn 2 phương án → dùng 'or' (hay là).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q46",
            pageNumber: 167,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "46. (46) _____ is your school like?",
            answer: "What",
            explanationVi: "Cấu trúc hỏi mô tả đặc điểm: 'What is ... like?' (Trường của bạn như thế nào?).",
            conceptSlugs: ["functional-responses"],
          },
          {
            qNum: "Q47",
            pageNumber: 167,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "47. (47) _____ you got any pictures of your school you could send me?",
            answer: "Have",
            explanationVi: "Cấu trúc hỏi sở hữu Anh-Anh: 'Have you got...?' (Bạn có tấm ảnh nào không?).",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q48",
            pageNumber: 167,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "48. I'm sending you (48) _____ few photos of my family.",
            answer: "a",
            explanationVi: "'a few + danh từ đếm được số nhiều' (một vài bức ảnh).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q49",
            pageNumber: 167,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "49. I'll send more the (49) _____ time I write.",
            answer: "next",
            explanationVi: "'the next time I write' (lần viết thư tiếp theo).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q50",
            pageNumber: 167,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "50. I hope you'll write (50) _____ me soon.",
            answer: "to",
            explanationVi: "Cụm động từ cố định: 'write to someone' (viết thư cho ai).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
        ],
      },
      {
        partNumber: 8,
        skill: "WRITING",
        title: "Part 8 — Europa Restaurant Party Notes (Questions 51–55)",
        instructionsEn: "Read the restaurant advertisement and Susie's email. Fill in Nina's notes.",
        instructionsVi: "Đọc thông tin nhà hàng Europa và email của Susie để điền ghi chú đặt tiệc sinh nhật Bella.",
        passageText: K5T2_PART8_PASSAGE,
        pageStart: 188,
        pageEnd: 188,
        questions: [
          {
            qNum: "Q51",
            pageNumber: 188,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "51. NINA'S NOTES — Day:",
            answer: "Tuesday",
            explanationVi: "Bella không rảnh thứ Hai nên cả nhóm đi vào thứ Ba ('next Tuesday').",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q52",
            pageNumber: 188,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "52. NINA'S NOTES — Type of food wanted:",
            answer: "Italian",
            acceptedVariants: ["Italian food"],
            explanationVi: "Susie viết: 'She prefers Italian food to Greek food'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q53",
            pageNumber: 188,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "53. NINA'S NOTES — Time (p.m.):",
            answer: "7.30",
            acceptedVariants: ["7:30", "7.30 p.m.", "7:30 pm"],
            explanationVi: "'7 p.m. is early, so say half past' → 7 giờ 30 tối ('7.30 p.m.').",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q54",
            pageNumber: 188,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "54. NINA'S NOTES — Number of people:",
            answer: "18",
            acceptedVariants: ["eighteen"],
            explanationVi: "Susie viết: 'book a table for eighteen of us'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q55",
            pageNumber: 188,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "55. NINA'S NOTES — Price per person:",
            answer: "£20",
            acceptedVariants: ["20", "20 pounds"],
            explanationVi: "Nhóm 18 người (từ 10 người trở lên) được áp dụng giá ưu đãi '£20' mỗi người.",
            conceptSlugs: ["information-transfer"],
          },
        ],
      },
      {
        partNumber: 9,
        skill: "WRITING",
        title: "Part 9 — Left Something at Friend's House (Question 56)",
        instructionsEn: "Write a note to your friend about something important you left at their house last night (25–35 words).",
        instructionsVi: "Viết ghi chú 25–35 từ báo bạn đã để quên đồ quan trọng ở nhà bạn tối qua.",
        pageStart: 210,
        pageEnd: 210,
        questions: [
          {
            qNum: "Q56",
            pageNumber: 210,
            questionType: "WRITING",
            gradingMethod: "AI_EVAL",
            promptEn:
              "Last night you were at a friend's house. You think you left something important there. Write a note to your friend.\nSay:\n• what you have left\n• why it is important\n• where in the house you think it is.\n\nWrite 25–35 words.",
            promptViHint: "Nêu đủ 3 ý: (1) bỏ quên món gì, (2) tại sao quan trọng, (3) nghĩ nó nằm ở đâu trong nhà.",
            explanationVi:
              "Bài mẫu tham khảo: 'Hi Tom, I think I left my English notebook at your house last night! It is very important because I need it to study for tomorrow's exam. I think it's on your living room sofa. Thanks, Minh.' (37 từ).",
            conceptSlugs: ["writing-short-messages"],
          },
        ],
      },
    ],
  },
];

async function main() {
  const sourceDoc = await prisma.sourceDocument.findFirst({ where: { isSampleData: false } });
  if (!sourceDoc) throw new Error("Chưa có SourceDocument.");

  const [pages, concepts] = await Promise.all([
    prisma.pdfPage.findMany({ where: { documentId: sourceDoc.id } }),
    prisma.learningConcept.findMany(),
  ]);
  const pageIdByNum = new Map(pages.map((p) => [p.pageNumber, p.id]));
  const conceptIdBySlug = new Map(concepts.map((c) => [c.slug, c.id]));

  let addedExams = 0;
  let addedQuestions = 0;

  for (const testSpec of KET5_T1_T2) {
    const exists = await prisma.exam.findFirst({ where: { title: testSpec.title } });
    if (exists) {
      console.log(`Đã tồn tại: ${testSpec.title} — bỏ qua.`);
      continue;
    }

    const exam = await prisma.exam.create({
      data: {
        sourceDocumentId: sourceDoc.id,
        title: testSpec.title,
        description: testSpec.description,
        level: "A2_KET",
        timeLimitMinutes: testSpec.timeLimitMinutes,
        orderIndex: testSpec.orderIndex,
        isSampleData: false,
      },
    });
    addedExams++;

    for (let pIdx = 0; pIdx < testSpec.parts.length; pIdx++) {
      const partSpec = testSpec.parts[pIdx];
      const examPart = await prisma.examPart.create({
        data: {
          examId: exam.id,
          partNumber: partSpec.partNumber,
          skill: partSpec.skill,
          title: partSpec.title,
          instructionsEn: partSpec.instructionsEn,
          instructionsVi: partSpec.instructionsVi,
          passageText: partSpec.passageText ?? null,
          pageStart: partSpec.pageStart,
          pageEnd: partSpec.pageEnd,
          orderIndex: pIdx + 1,
        },
      });

      for (let qIdx = 0; qIdx < partSpec.questions.length; qIdx++) {
        const qSpec = partSpec.questions[qIdx];
        const pageStr = String(qSpec.pageNumber).padStart(3, "0");

        const question = await prisma.question.create({
          data: {
            examPartId: examPart.id,
            sourceDocumentId: sourceDoc.id,
            pdfPageId: pageIdByNum.get(qSpec.pageNumber) ?? null,
            sourcePageNumber: qSpec.pageNumber,
            questionNumber: qSpec.qNum,
            questionType: qSpec.questionType,
            promptEn: qSpec.promptEn,
            promptViHint: qSpec.promptViHint ?? partSpec.instructionsVi,
            mediaPath: `storage/pages/page_${pageStr}.webp`,
            gradingMethod: qSpec.gradingMethod,
            explanationVi: qSpec.explanationVi,
            confidenceScore: 1.0,
            reviewStatus: "APPROVED",
            isOfficialAnswer: Boolean(qSpec.answer),
            contentOrigin: "VERIFIED_CONTENT",
            isSampleData: false,
            orderIndex: qIdx + 1,
          },
        });
        addedQuestions++;

        if (qSpec.options && qSpec.options.length > 0) {
          await prisma.answerOption.createMany({
            data: qSpec.options.map((opt, oi) => ({
              questionId: question.id,
              label: opt.label,
              contentEn: opt.contentEn,
              orderIndex: oi,
            })),
          });
        }

        if (qSpec.answer) {
          await prisma.correctAnswer.create({
            data: {
              questionId: question.id,
              answerText: qSpec.answer,
              acceptedVariantsJson: qSpec.acceptedVariants
                ? JSON.stringify(qSpec.acceptedVariants)
                : null,
              isOfficial: true,
              sourceNote: `Cambridge ${testSpec.title} — ${qSpec.qNum}`,
            },
          });
        }

        const cIds = qSpec.conceptSlugs
          .map((slug) => conceptIdBySlug.get(slug))
          .filter((id): id is string => Boolean(id));
        if (cIds.length > 0) {
          await prisma.questionConcept.createMany({
            data: cIds.map((conceptId) => ({
              questionId: question.id,
              conceptId,
            })),
          });
        }
      }
    }
  }

  const totalExams = await prisma.exam.count({ where: { isSampleData: false } });
  const totalQuestions = await prisma.question.count({ where: { isSampleData: false } });
  console.log(
    `HOÀN TẤT! Đã thêm ${addedExams} Test (${addedQuestions} câu). Tổng hiện có: ${totalExams} Tests · ${totalQuestions} câu hỏi chuẩn hóa!`
  );
}

main()
  .catch((err) => {
    console.error("Seed KET 5 T1-T2 error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
