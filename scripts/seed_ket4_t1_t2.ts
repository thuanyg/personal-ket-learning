/**
 * Non-destructive seeder: appends KET 4 — Test 1 & KET 4 — Test 2
 * (102 individually structured quiz questions with verified answers,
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

const NOTICE_K4_T1 = [
  { label: "A", contentEn: "KEEP THIS MEDICINE AWAY FROM CHILDREN" },
  { label: "B", contentEn: "Check your holiday insurance now before you go away." },
  { label: "C", contentEn: "SORRY! No showers in the Sports Centre this week" },
  { label: "D", contentEn: "Dr Jenkins is on holiday until Friday" },
  { label: "E", contentEn: "TODAY — Day trip to the mountains — Wear something warm!" },
  { label: "F", contentEn: "CAR WASH £4 — We'll make it look like new" },
  { label: "G", contentEn: "All our winter holidays — 25% cheaper" },
  { label: "H", contentEn: "We buy and sell second-hand clothes." },
];

const NOTICE_K4_T2 = [
  { label: "A", contentEn: "SEATS AT THE FRONT RESERVED FOR CHILDREN" },
  { label: "B", contentEn: "SATURDAY–SUNDAY — Travel First Class at Second Class prices" },
  { label: "C", contentEn: "Waiting Room closed for cleaning" },
  { label: "D", contentEn: "TRAINS — For a seat, book early (one week in advance)" },
  { label: "E", contentEn: "WAITING ROOM — For passengers with First Class tickets" },
  { label: "F", contentEn: "QUEEN'S THEATRE — ALL TICKETS SOLD OUT — STANDING ROOM ONLY" },
  { label: "G", contentEn: "Please wait for a waitress to show you to your seat." },
  { label: "H", contentEn: "THIS WEEK ONLY! Buy two full-price tickets, get one half-price!" },
];

const K4T1_PART4_PASSAGE = `BILL BRYSON

I was born in the United States but I have written several travel books about England. I lived there with my wife and four children for 20 years, but for the last three years we have lived in the United States. Our children are now learning about life in the United States. I'm sure they will be happier because they have lived in two countries. I like Britain and I want to return, but my daughter, Felicity, is going to start college here soon, so it won't be for another four years.

I have just been to England for six weeks to work on a radio programme about the English language and also to talk about the book I've just written. Most writers don't like doing this; they don't like travelling around the country, selling their book. I don't mind it. I like visiting new places and meeting lots of people. It's very different from the life I have in the United States when I'm writing. In England, people drove me around in big cars and I stayed in expensive hotels. It was good because I didn't have to pay any bills. Everyone was kind to me and it was fun.`;

const K4T1_PART5_PASSAGE = `CROCODILES

We can find crocodiles in tropical parts of (0: the) world, for example Africa, South America and Northern Australia.

They spend most of the time (28) _____ slow-moving water but they (29) _____ move fast through the water and on land. You often see crocodiles together in large groups. They (30) _____ everything they catch, (31) _____ fish, birds and small animals. And sometimes they make a meal of large animals or even people.

There are (32) _____ than ten types of crocodile. They all have very sharp teeth. They often lose (33) _____ teeth, but soon get new ones. Crocodiles are usually about 3.5 metres long, but some are much (34) _____. Crocodiles live (35) _____ a long time. The oldest one kept in a zoo was 66 years old.`;

const K4T1_PART7_PASSAGE = `Dear David,
I'm going to visit your country (0: next) month. I'm going to travel (41) _____ two friends. We don't know (42) _____ to stay. Are (43) _____ any cheap hotels in your town? We (44) _____ like to stay somewhere in the centre. Can (45) _____ help us?
Carlos

Dear Carlos,
Hotels in the centre (46) _____ expensive, but I have good news. I (47) _____ spoken to my aunt Gloria about you and she says you can all stay at (48) _____ house. It (49) _____ more bedrooms than my house! That (50) _____ be all right for you, won't it?
David`;

const K4T1_PART8_PASSAGE = `NOTE — 10.06.04 — To: Anna Dahlin — From: Elaine Smith
Here is the information about language classes at City College. The Russian class is full and so is the German one, but there are still places in the Italian one. Please send me your registration form tomorrow.

CITY COLLEGE TIMETABLE
• Monday: Russian (7 p.m. – 8 p.m.)
• Tuesday: Italian (6 p.m. – 8 p.m.)
• Thursday: German (8 p.m. – 9 p.m.)
Prices: One-hour classes £120 | Two-hour classes £180`;

const K4T2_PART4_PASSAGE = `SNOWBOARDING

Victoria Jamieson from Britain started snowboarding at 20. She is now 23 and has won many competitions in this sport. We spoke to her when she was at a snowboarding competition last week in Switzerland and asked her why she started the sport.

'I've always skied and loved the mountains, so it seemed natural to start snowboarding. It doesn't take long to learn and you can become really good in a few months.'

We asked her if she had to do a lot of practice. 'Well, in winter I snowboard in the mountains every day from 8.30 a.m. until 4 p.m. I also run and go biking. But I just love doing it all! I like the competitions and being in the mountains. It's so beautiful. But free-riding, that's doing what you want when you're not in a competition, is the best thing in the world for me.'

We asked her what is important when you're learning. 'You can learn quickly but you need lessons. It's also important to have the right clothes so you don't get wet because, to begin with, you spend a lot of time falling down!'`;

const K4T2_PART5_PASSAGE = `BEARS

The bear can (0: be) a dangerous animal. The adult bear is very strong and it can kill a person. Bears are good at (28) _____ trees and they can run very fast. But they cannot see well and, (29) _____ most animals, they find food by using (30) _____ noses.

There are seven kinds of bear. The (31) _____ is the white polar bear, which is almost three metres tall. There are two kinds of black bear. (32) _____ lives in the forests of North America, and the other lives in South-East Asia. But not (33) _____ black bears are black. They may be dark brown or a reddish brown.

Everyone loves the black and white panda bear, which comes from China. Not (34) _____ pandas live in the forest today because (35) _____ is difficult to find food.`;

const K4T2_PART7_PASSAGE = `23 Oak Avenue, Manchester
Dear Sir or Madam,

I (0: would) like a room at your hotel (41) _____ three nights from September 15th (42) _____ 17th.
I'd like a single room (43) _____ a shower. I also need (44) _____ telephone in my room. Please can I (45) _____ a quiet room on (46) _____ ground floor?

I am going to drive to the hotel. Is (47) _____ a hotel car park? I (48) _____ arrive at about 10.30 p.m. What (49) _____ does the restaurant close in the evening? If possible, I would like a meal (50) _____ I arrive.

Thank you for your help.
Yours faithfully, Mark Jones`;

const K4T2_PART8_PASSAGE = `ADVERTISEMENT — NEW BOOK
"A BOY'S LIFE" by Mick Blake — £12.99

E-MAIL — To: Ron Baker — From: Jane Usher
Can you get Mick Blake's new book for me? I think it costs £15. I can't remember what it's called. I liked his other book, 'Football Families'. I'm going to go on holiday on 20th December so I want it by the 19th. If there's a problem, phone me at work (922769) or in the evening at home (765541). Thanks. — Jane Usher`;

const KET4_T1_T2: StructuredTest[] = [
  {
    title: "KET 4 — Test 1 (Reading & Writing · Đầy đủ Part 1–9)",
    description:
      "Bộ đề hoàn chỉnh KET 4 Test 1 chuẩn hóa từ KET-đầy đủ.pdf: 51 câu hỏi độc lập kèm đáp án chính xác, giải thích tiếng Việt chi tiết và ảnh trang PDF gốc.",
    timeLimitMinutes: 70,
    orderIndex: 9,
    parts: [
      {
        partNumber: 1,
        skill: "READING",
        title: "Part 1 — Notices & Signs (Questions 1–5)",
        instructionsEn: "Which notice (A–H) says this (1–5)?",
        instructionsVi: "Chọn biển báo (A–H) tương ứng với mỗi câu mô tả (1–5).",
        pageStart: 9,
        pageEnd: 9,
        questions: [
          {
            qNum: "Q1",
            pageNumber: 9,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "1. These cost less than usual.",
            options: NOTICE_K4_T1,
            answer: "G",
            explanationVi: "Biển G ghi 'All our winter holidays — 25% cheaper' (rẻ hơn 25% so với bình thường).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q2",
            pageNumber: 9,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "2. This is a bad time to be ill.",
            options: NOTICE_K4_T1,
            answer: "D",
            explanationVi: "Biển D ghi 'Dr Jenkins is on holiday until Friday' (Bác sĩ đang đi nghỉ) → không may nếu bị ốm lúc này.",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q3",
            pageNumber: 9,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "3. Be careful where you put this.",
            options: NOTICE_K4_T1,
            answer: "A",
            explanationVi: "Biển A ghi 'KEEP THIS MEDICINE AWAY FROM CHILDREN' (Để thuốc tránh xa tầm tay trẻ em).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q4",
            pageNumber: 9,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "4. You will need to take a heavy sweater or jacket with you.",
            options: NOTICE_K4_T1,
            answer: "E",
            explanationVi: "Biển E ghi 'Day trip to the mountains — Wear something warm!' (Mặc đồ ấm khi lên núi).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q5",
            pageNumber: 9,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "5. You will not be able to wash yourself here for a few days.",
            options: NOTICE_K4_T1,
            answer: "C",
            explanationVi: "Biển C ghi 'No showers in the Sports Centre this week' (Tuần này trung tâm thể thao không có phòng tắm vòi sen).",
            conceptSlugs: ["notices-signs-vocab"],
          },
        ],
      },
      {
        partNumber: 2,
        skill: "READING",
        title: "Part 2 — Cooking a Meal (Questions 6–10)",
        instructionsEn: "Read the sentences about cooking a meal. Choose A, B or C.",
        instructionsVi: "Chọn từ đúng nhất (A, B hoặc C) hoàn thành câu chuyện Louise nấu bữa tối.",
        pageStart: 29,
        pageEnd: 29,
        questions: [
          {
            qNum: "Q6",
            pageNumber: 29,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "6. She _____ all of them to dinner at her house on Saturday evening.",
            options: [
              { label: "A", contentEn: "phoned" },
              { label: "B", contentEn: "invited" },
              { label: "C", contentEn: "said" },
            ],
            answer: "B",
            explanationVi: "Cấu trúc 'invite someone to dinner' (mời ai đó ăn tối).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q7",
            pageNumber: 29,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "7. Louise wrote the things she needed to buy for the meal on a _____ of paper.",
            options: [
              { label: "A", contentEn: "piece" },
              { label: "B", contentEn: "slice" },
              { label: "C", contentEn: "part" },
            ],
            answer: "A",
            explanationVi: "Cụm từ cố định: 'a piece of paper' (một tờ giấy). 'slice' dùng cho bánh mì/hoa quả.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q8",
            pageNumber: 29,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "8. She was _____ on Saturday morning so she went shopping in the afternoon.",
            options: [
              { label: "A", contentEn: "full" },
              { label: "B", contentEn: "busy" },
              { label: "C", contentEn: "difficult" },
            ],
            answer: "B",
            explanationVi: "Buổi sáng cô ấy bận ('busy') nên đi mua sắm vào buổi chiều.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q9",
            pageNumber: 29,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "9. Louise _____ two hours cooking the meal.",
            options: [
              { label: "A", contentEn: "waited" },
              { label: "B", contentEn: "spent" },
              { label: "C", contentEn: "passed" },
            ],
            answer: "B",
            explanationVi: "Cấu trúc cố định: 'spend + thời gian + V-ing' (dành 2 tiếng để nấu bữa ăn).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q10",
            pageNumber: 29,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "10. When the meal was _____, everyone sat down to eat.",
            options: [
              { label: "A", contentEn: "right" },
              { label: "B", contentEn: "sure" },
              { label: "C", contentEn: "ready" },
            ],
            answer: "C",
            explanationVi: "Khi bữa ăn đã sẵn sàng ('the meal was ready'), mọi người ngồi xuống ăn.",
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
        pageStart: 49,
        pageEnd: 49,
        questions: [
          {
            qNum: "Q11",
            pageNumber: 49,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "11. Are you sure the match starts at two?",
            options: [
              { label: "A", contentEn: "It started well." },
              { label: "B", contentEn: "It's all right." },
              { label: "C", contentEn: "I think so." },
            ],
            answer: "C",
            explanationVi: "Đáp câu hỏi xác nhận 'Bạn có chắc không?' → 'I think so.' (Tôi nghĩ vậy).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q12",
            pageNumber: 49,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "12. I saw the new Spielberg film last night.",
            options: [
              { label: "A", contentEn: "Did I go?" },
              { label: "B", contentEn: "Has he come?" },
              { label: "C", contentEn: "Was it good?" },
            ],
            answer: "C",
            explanationVi: "Bạn kể vừa xem phim mới tối qua → hỏi cảm nhận 'Was it good?' (Phim có hay không?).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q13",
            pageNumber: 49,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "13. How did the accident happen?",
            options: [
              { label: "A", contentEn: "I can't go there." },
              { label: "B", contentEn: "I didn't see it." },
              { label: "C", contentEn: "I don't know how to." },
            ],
            answer: "B",
            explanationVi: "Hỏi vụ tai nạn xảy ra thế nào → đáp hợp lý nhất là 'I didn't see it.' (Tôi đã không nhìn thấy).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q14",
            pageNumber: 49,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "14. Hello, I'd like to speak to Mr Green, please.",
            options: [
              { label: "A", contentEn: "Sorry, can you say that again?" },
              { label: "B", contentEn: "I'm sorry, I'll call again later." },
              { label: "C", contentEn: "I'm afraid I don't know." },
            ],
            answer: "A",
            explanationVi: "Trong hội thoại điện thoại khi nghe không rõ tên người cần gặp → 'Sorry, can you say that again?'.",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q15",
            pageNumber: 49,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "15. May I leave now?",
            options: [
              { label: "A", contentEn: "When we've finished." },
              { label: "B", contentEn: "Until tomorrow." },
              { label: "C", contentEn: "I don't agree." },
            ],
            answer: "A",
            explanationVi: "Hỏi xin phép rời đi ngay bây giờ → 'When we've finished.' (Khi nào chúng ta làm xong đã).",
            conceptSlugs: ["everyday-conversations"],
          },
        ],
      },
      {
        partNumber: 4,
        skill: "READING",
        title: "Part 4 — Bill Bryson (Questions 21–27)",
        instructionsEn: "Read the article about Bill Bryson. Are sentences 21–27 Right (A), Wrong (B) or Doesn't say (C)?",
        instructionsVi: "Đọc bài về nhà văn Bill Bryson và chọn A (Đúng), B (Sai) hoặc C (Không đề cập).",
        passageText: K4T1_PART4_PASSAGE,
        pageStart: 77,
        pageEnd: 78,
        questions: [
          {
            qNum: "Q21",
            pageNumber: 78,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "21. Bill returned to the United States after living in England for a long time.",
            answer: "A",
            explanationVi: "Đúng (A): Ông sống ở Anh 20 năm rồi chuyển về Mỹ sống 3 năm gần đây.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q22",
            pageNumber: 78,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "22. Bill thinks it will be good for his children to live in more than one country.",
            answer: "A",
            explanationVi: "Đúng (A): Ông viết 'I'm sure they will be happier because they have lived in two countries.'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q23",
            pageNumber: 78,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "23. Bill's daughter didn't want to go to college in England.",
            answer: "C",
            explanationVi: "Không đề cập (C): Bài chỉ nói con gái Felicity sắp học đại học ở Mỹ, không nói cô ấy có muốn học ở Anh không.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q24",
            pageNumber: 78,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "24. Bill has just visited England to finish writing his new book.",
            answer: "B",
            explanationVi: "Sai (B): Ông sang Anh để làm chương trình radio và nói về cuốn sách ĐÃ VIẾT XONG ('the book I've just written').",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q25",
            pageNumber: 78,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "25. Bill is happy with the things he has to do to sell his books.",
            answer: "A",
            explanationVi: "Đúng (A): Ông nói 'I don't mind it. I like visiting new places and meeting lots of people... it was fun.'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q26",
            pageNumber: 78,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "26. Bill has travelled to many different places in the United States.",
            answer: "C",
            explanationVi: "Không đề cập (C): Bài chỉ nói ông đi khắp nước Anh quảng bá sách, không nhắc việc đi lại trong nước Mỹ.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q27",
            pageNumber: 78,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "27. It cost Bill a lot of money to travel around England for six weeks.",
            answer: "B",
            explanationVi: "Sai (B): Ông nói rõ 'It was good because I didn't have to pay any bills.' (không phải trả hóa đơn nào).",
            conceptSlugs: ["reading-for-detail"],
          },
        ],
      },
      {
        partNumber: 5,
        skill: "READING",
        title: "Part 5 — Crocodiles (Questions 28–35)",
        instructionsEn: "Read the article about crocodiles. Choose A, B or C for each space (28–35).",
        instructionsVi: "Đọc bài về cá sấu và chọn đáp án ngữ pháp đúng (A, B hoặc C).",
        passageText: K4T1_PART5_PASSAGE,
        pageStart: 113,
        pageEnd: 114,
        questions: [
          {
            qNum: "Q28",
            pageNumber: 114,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "28. They spend most of the time (28) _____ slow-moving water...",
            options: [
              { label: "A", contentEn: "in" },
              { label: "B", contentEn: "on" },
              { label: "C", contentEn: "at" },
            ],
            answer: "A",
            explanationVi: "'in water' (ở trong nước).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q29",
            pageNumber: 114,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "29. ...but they (29) _____ move fast through the water and on land.",
            options: [
              { label: "A", contentEn: "are" },
              { label: "B", contentEn: "can" },
              { label: "C", contentEn: "have" },
            ],
            answer: "B",
            explanationVi: "Chỉ khả năng trước động từ nguyên mẫu 'move' → 'can move fast'.",
            conceptSlugs: ["modal-verbs-a2"],
          },
          {
            qNum: "Q30",
            pageNumber: 114,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "30. They (30) _____ everything they catch...",
            options: [
              { label: "A", contentEn: "eats" },
              { label: "B", contentEn: "eat" },
              { label: "C", contentEn: "ate" },
            ],
            answer: "B",
            explanationVi: "Sự thật hiển nhiên chia Hiện tại đơn, chủ ngữ số nhiều 'They' → 'eat'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q31",
            pageNumber: 114,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "31. They eat everything they catch, (31) _____ fish, birds and small animals.",
            options: [
              { label: "A", contentEn: "by" },
              { label: "B", contentEn: "like" },
              { label: "C", contentEn: "to" },
            ],
            answer: "B",
            explanationVi: "'like' mang nghĩa 'chẳng hạn như / giống như' để liệt kê ví dụ.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q32",
            pageNumber: 114,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "32. There are (32) _____ than ten types of crocodile.",
            options: [
              { label: "A", contentEn: "more" },
              { label: "B", contentEn: "most" },
              { label: "C", contentEn: "many" },
            ],
            answer: "A",
            explanationVi: "Cấu trúc 'more than + số lượng' (hơn 10 loài cá sấu).",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q33",
            pageNumber: 114,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "33. They often lose (33) _____ teeth, but soon get new ones.",
            options: [
              { label: "A", contentEn: "this" },
              { label: "B", contentEn: "that" },
              { label: "C", contentEn: "these" },
            ],
            answer: "C",
            explanationVi: "'teeth' là danh từ số nhiều → chỉ có 'these' đi với danh từ số nhiều.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q34",
            pageNumber: 114,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "34. Crocodiles are usually about 3.5 metres long, but some are much (34) _____.",
            options: [
              { label: "A", contentEn: "bigger" },
              { label: "B", contentEn: "big" },
              { label: "C", contentEn: "biggest" },
            ],
            answer: "A",
            explanationVi: "Sau 'much' dùng tính từ so sánh hơn → 'much bigger' (lớn hơn nhiều).",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q35",
            pageNumber: 114,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "35. Crocodiles live (35) _____ a long time.",
            options: [
              { label: "A", contentEn: "for" },
              { label: "B", contentEn: "since" },
              { label: "C", contentEn: "during" },
            ],
            answer: "A",
            explanationVi: "Cụm cố định: 'for a long time' (trong thời gian dài).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
        ],
      },
      {
        partNumber: 6,
        skill: "WRITING",
        title: "Part 6 — Holiday Words (Questions 36–40)",
        instructionsEn: "Read the descriptions of some holiday words. What is the word for each one?",
        instructionsVi: "Đọc định nghĩa từ vựng du lịch và điền đúng chính tả.",
        pageStart: 149,
        pageEnd: 149,
        questions: [
          {
            qNum: "Q36",
            pageNumber: 149,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "36. This is where you lie in the sun and go swimming.\nGợi ý: b _ _ _ _ (5 chữ cái)",
            answer: "beach",
            explanationVi: "'beach' (bãi biển) — nơi nằm tắm nắng và bơi lội.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q37",
            pageNumber: 149,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "37. You can pack all your holiday clothes in this.\nGợi ý: s _ _ _ _ _ _ _ (8 chữ cái)",
            answer: "suitcase",
            explanationVi: "'suitcase' (va-li) — xếp quần áo mang đi du lịch.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q38",
            pageNumber: 149,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "38. Without this you cannot go to some countries.\nGợi ý: p _ _ _ _ _ _ _ (8 chữ cái)",
            answer: "passport",
            explanationVi: "'passport' (hộ chiếu) — bắt buộc phải có khi xuất nhập cảnh.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q39",
            pageNumber: 149,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "39. This is what you use to dry yourself after you go swimming.\nGợi ý: t _ _ _ _ (5 chữ cái)",
            answer: "towel",
            explanationVi: "'towel' (khăn tắm) — dùng để lau khô người sau khi bơi.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q40",
            pageNumber: 149,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "40. You need to put a stamp on this to send it to a friend.\nGợi ý: p _ _ _ _ _ _ _ (8 chữ cái)",
            answer: "postcard",
            explanationVi: "'postcard' (bưu thiếp) — dán tem để gửi qua bưu điện cho bạn.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
        ],
      },
      {
        partNumber: 7,
        skill: "WRITING",
        title: "Part 7 — Open Cloze Letters: Carlos & David (Questions 41–50)",
        instructionsEn: "Complete these letters. Write ONE word for each space.",
        instructionsVi: "Điền duy nhất MỘT từ tiếng Anh phù hợp vào mỗi chỗ trống.",
        passageText: K4T1_PART7_PASSAGE,
        pageStart: 162,
        pageEnd: 162,
        questions: [
          {
            qNum: "Q41",
            pageNumber: 162,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "41. I'm going to travel (41) _____ two friends.",
            answer: "with",
            explanationVi: "'travel with two friends' (đi du lịch cùng hai người bạn).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q42",
            pageNumber: 162,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "42. We don't know (42) _____ to stay.",
            answer: "where",
            explanationVi: "Cấu trúc 'know where to stay' (biết ở đâu).",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q43",
            pageNumber: 162,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "43. Are (43) _____ any cheap hotels in your town?",
            answer: "there",
            explanationVi: "Câu hỏi 'Are there any...?' (Có khách sạn giá rẻ nào không?).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q44",
            pageNumber: 162,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "44. We (44) _____ like to stay somewhere in the centre.",
            answer: "would",
            acceptedVariants: ["'d"],
            explanationVi: "Cấu trúc 'would like to V' (muốn ở khu vực trung tâm).",
            conceptSlugs: ["modal-verbs-a2"],
          },
          {
            qNum: "Q45",
            pageNumber: 162,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "45. Can (45) _____ help us?",
            answer: "you",
            explanationVi: "Hỏi nhờ David giúp đỡ → 'Can you help us?'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q46",
            pageNumber: 162,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "46. Hotels in the centre (46) _____ expensive, but I have good news.",
            answer: "are",
            explanationVi: "Chủ ngữ số nhiều 'Hotels' + tính từ 'expensive' → động từ to be 'are'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q47",
            pageNumber: 162,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "47. I (47) _____ spoken to my aunt Gloria about you...",
            answer: "have",
            acceptedVariants: ["'ve"],
            explanationVi: "Thì Hiện tại hoàn thành với phân từ hai 'spoken' → 'I have spoken'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q48",
            pageNumber: 162,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "48. ...she says you can all stay at (48) _____ house.",
            answer: "her",
            explanationVi: "Nhà của dì Gloria ('she') → tính từ sở hữu 'her house'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q49",
            pageNumber: 162,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "49. It (49) _____ more bedrooms than my house!",
            answer: "has",
            explanationVi: "Chủ ngữ số ít 'It' chia Hiện tại đơn mang nghĩa sở hữu → 'It has'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q50",
            pageNumber: 162,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "50. That (50) _____ be all right for you, won't it?",
            answer: "will",
            explanationVi: "Câu hỏi đuôi là 'won't it?' → vế trước chắc chắn dùng 'will'.",
            conceptSlugs: ["open-cloze-grammar"],
          },
        ],
      },
      {
        partNumber: 8,
        skill: "WRITING",
        title: "Part 8 — City College Registration Form (Questions 51–55)",
        instructionsEn: "Read Elaine Smith's note and the language classes timetable. Fill in the form.",
        instructionsVi: "Đọc thông báo lớp học ngôn ngữ và điền đơn đăng ký cho Anna Dahlin.",
        passageText: K4T1_PART8_PASSAGE,
        pageStart: 183,
        pageEnd: 183,
        questions: [
          {
            qNum: "Q51",
            pageNumber: 183,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "51. REGISTRATION FORM — Name of student:",
            answer: "Anna Dahlin",
            explanationVi: "Thư gửi cho học viên 'To: Anna Dahlin' (Elaine Smith là người quản lý lớp).",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q52",
            pageNumber: 183,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "52. REGISTRATION FORM — Language course:",
            answer: "Italian",
            explanationVi: "Lớp tiếng Nga và Đức đã đầy, chỉ còn chỗ lớp tiếng Ý ('Italian').",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q53",
            pageNumber: 183,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "53. REGISTRATION FORM — Day:",
            answer: "Tuesday",
            explanationVi: "Theo lịch học, lớp Italian học vào thứ Ba ('Tuesday').",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q54",
            pageNumber: 183,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "54. REGISTRATION FORM — Start time:",
            answer: "6 p.m.",
            acceptedVariants: ["6pm", "6:00 p.m.", "18:00"],
            explanationVi: "Lớp Italian học từ 6 p.m. đến 8 p.m. → giờ bắt đầu là '6 p.m.'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q55",
            pageNumber: 183,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "55. REGISTRATION FORM — Price:",
            answer: "£180",
            acceptedVariants: ["180", "180 pounds"],
            explanationVi: "Lớp Italian kéo dài 2 tiếng (6 p.m. – 8 p.m.) → áp dụng mức giá lớp 2 tiếng: '£180'.",
            conceptSlugs: ["information-transfer"],
          },
        ],
      },
      {
        partNumber: 9,
        skill: "WRITING",
        title: "Part 9 — Email to Mike About Mobile Phone (Question 56)",
        instructionsEn: "Write an email to Mike answering his three questions about your new mobile phone (25–35 words).",
        instructionsVi: "Viết email 25–35 từ trả lời đủ 3 câu hỏi của Mike về chiếc điện thoại mới mua.",
        pageStart: 205,
        pageEnd: 205,
        questions: [
          {
            qNum: "Q56",
            pageNumber: 205,
            questionType: "WRITING",
            gradingMethod: "AI_EVAL",
            promptEn:
              "Read this email from your friend, Mike:\n\n\"So you finally bought a mobile phone. Tell me about it. What do you like about it? How much did it cost? What colour is it? Write soon.\"\n\nWrite an email to Mike and answer his questions. Write 25–35 words.",
            promptViHint: "Trả lời đủ 3 ý: (1) thích điểm gì ở điện thoại, (2) giá bao nhiêu tiền, (3) màu gì.",
            explanationVi:
              "Bài mẫu tham khảo: 'Hi Mike, Yes, I bought a new mobile phone yesterday! It is dark blue and it cost £120. I really like it because it is very light and takes great photos. Best, Minh.' (34 từ).",
            conceptSlugs: ["writing-short-messages"],
          },
        ],
      },
    ],
  },
  {
    title: "KET 4 — Test 2 (Reading & Writing · Đầy đủ Part 1–9)",
    description:
      "Bộ đề hoàn chỉnh KET 4 Test 2 chuẩn hóa từ KET-đầy đủ.pdf: 51 câu hỏi độc lập kèm đáp án chính xác, giải thích tiếng Việt chi tiết và ảnh trang PDF gốc.",
    timeLimitMinutes: 70,
    orderIndex: 10,
    parts: [
      {
        partNumber: 1,
        skill: "READING",
        title: "Part 1 — Notices & Signs (Questions 1–5)",
        instructionsEn: "Which notice (A–H) says this (1–5)?",
        instructionsVi: "Chọn biển báo (A–H) tương ứng với mỗi câu mô tả (1–5).",
        pageStart: 10,
        pageEnd: 10,
        questions: [
          {
            qNum: "Q1",
            pageNumber: 10,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "1. If you have a second class ticket, you can't go in here.",
            options: NOTICE_K4_T2,
            answer: "E",
            explanationVi: "Biển E ghi 'WAITING ROOM — For passengers with First Class tickets' (Chỉ dành cho hành khách vé hạng nhất).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q2",
            pageNumber: 10,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "2. You should wait here before you sit down.",
            options: NOTICE_K4_T2,
            answer: "G",
            explanationVi: "Biển G ghi 'Please wait for a waitress to show you to your seat.' (Đợi nhân viên dẫn vào bàn).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q3",
            pageNumber: 10,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "3. There are no more seats for the show.",
            options: NOTICE_K4_T2,
            answer: "F",
            explanationVi: "Biển F ghi 'QUEEN'S THEATRE — ALL TICKETS SOLD OUT — STANDING ROOM ONLY' (Hết chỗ ngồi, chỉ còn chỗ đứng).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q4",
            pageNumber: 10,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "4. If you want a seat, get your ticket seven days before you travel.",
            options: NOTICE_K4_T2,
            answer: "D",
            explanationVi: "Biển D ghi 'For a seat, book early (one week in advance)' ('one week' = 7 days).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q5",
            pageNumber: 10,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "5. First class tickets are cheaper at the weekend.",
            options: NOTICE_K4_T2,
            answer: "B",
            explanationVi: "Biển B ghi 'SATURDAY–SUNDAY — Travel First Class at Second Class prices' (Cuối tuần đi hạng nhất với giá hạng hai).",
            conceptSlugs: ["notices-signs-vocab"],
          },
        ],
      },
      {
        partNumber: 2,
        skill: "READING",
        title: "Part 2 — Helping in the Kitchen (Questions 6–10)",
        instructionsEn: "Read the sentences about cooking. Choose A, B or C.",
        instructionsVi: "Chọn từ đúng nhất (A, B hoặc C) hoàn thành các câu về việc nấu ăn trong bếp.",
        pageStart: 30,
        pageEnd: 30,
        questions: [
          {
            qNum: "Q6",
            pageNumber: 30,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "6. My mother often asks me to _____ up the vegetables for her.",
            options: [
              { label: "A", contentEn: "put" },
              { label: "B", contentEn: "make" },
              { label: "C", contentEn: "cut" },
            ],
            answer: "C",
            explanationVi: "Cụm động từ 'cut up the vegetables' (thái/cắt nhỏ rau củ).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q7",
            pageNumber: 30,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "7. Everybody in our family _____ fish to meat.",
            options: [
              { label: "A", contentEn: "enjoys" },
              { label: "B", contentEn: "prefers" },
              { label: "C", contentEn: "likes" },
            ],
            answer: "B",
            explanationVi: "Cấu trúc cố định: 'prefer A to B' (thích cá hơn thịt).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q8",
            pageNumber: 30,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "8. Once, I forgot the cooker was hot and _____ my hand.",
            options: [
              { label: "A", contentEn: "boiled" },
              { label: "B", contentEn: "burnt" },
              { label: "C", contentEn: "fried" },
            ],
            answer: "B",
            explanationVi: "'burn one's hand' (bị bỏng tay → quá khứ: 'burnt my hand').",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q9",
            pageNumber: 30,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "9. Cooking a good meal can _____ a long time.",
            options: [
              { label: "A", contentEn: "spend" },
              { label: "B", contentEn: "take" },
              { label: "C", contentEn: "use" },
            ],
            answer: "B",
            explanationVi: "Chủ ngữ là việc/hoạt động ('Cooking a good meal') → dùng 'take a long time' (tốn nhiều thời gian). 'spend' chỉ dùng cho chủ ngữ là người.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q10",
            pageNumber: 30,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "10. At the supermarket, some food like pizza is _____ to cook.",
            options: [
              { label: "A", contentEn: "right" },
              { label: "B", contentEn: "ready" },
              { label: "C", contentEn: "free" },
            ],
            answer: "B",
            explanationVi: "Cấu trúc 'ready to cook' (đồ làm sẵn, chỉ việc cho vào nấu/nướng).",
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
        pageStart: 50,
        pageEnd: 50,
        questions: [
          {
            qNum: "Q11",
            pageNumber: 50,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "11. Let's listen to this new CD.",
            options: [
              { label: "A", contentEn: "Who's the singer?" },
              { label: "B", contentEn: "It's in the record shop." },
              { label: "C", contentEn: "I can hear it." },
            ],
            answer: "A",
            explanationVi: "Hỏi tiếp về đĩa nhạc mới → 'Who's the singer?' (Ca sĩ nào hát thế?).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q12",
            pageNumber: 50,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "12. I'd like two tickets for tonight.",
            options: [
              { label: "A", contentEn: "I'll just check for you." },
              { label: "B", contentEn: "Afternoon and evening." },
              { label: "C", contentEn: "How much did you pay?" },
            ],
            answer: "A",
            explanationVi: "Nhân viên bán vé đáp lịch sự khi khách hỏi mua vé tối nay → 'I'll just check for you.' (Để tôi kiểm tra giúp anh/chị).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q13",
            pageNumber: 50,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "13. What time did the meeting end?",
            options: [
              { label: "A", contentEn: "In a minute." },
              { label: "B", contentEn: "For half an hour." },
              { label: "C", contentEn: "Just before lunch." },
            ],
            answer: "C",
            explanationVi: "'What time did... end?' hỏi mốc giờ kết thúc trong quá khứ → 'Just before lunch.' (Ngay trước bữa trưa).",
            conceptSlugs: ["functional-responses"],
          },
          {
            qNum: "Q14",
            pageNumber: 50,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "14. I can't do this maths problem.",
            options: [
              { label: "A", contentEn: "I suppose so." },
              { label: "B", contentEn: "Let me see." },
              { label: "C", contentEn: "Certainly not." },
            ],
            answer: "B",
            explanationVi: "Đề nghị xem giúp bài toán → 'Let me see.' (Để mình xem nào).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q15",
            pageNumber: 50,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "15. Do you like Jane's new flat?",
            options: [
              { label: "A", contentEn: "I don't go there." },
              { label: "B", contentEn: "She likes the new house." },
              { label: "C", contentEn: "The rooms are rather small." },
            ],
            answer: "C",
            explanationVi: "Nêu nhận xét thực tế về căn hộ mới của Jane → 'The rooms are rather small.' (Các phòng hơi nhỏ).",
            conceptSlugs: ["everyday-conversations"],
          },
        ],
      },
      {
        partNumber: 4,
        skill: "READING",
        title: "Part 4 — Snowboarding (Questions 21–27)",
        instructionsEn: "Read the article about snowboarding. Are sentences 21–27 Right (A), Wrong (B) or Doesn't say (C)?",
        instructionsVi: "Đọc bài về môn trượt ván tuyết và chọn A (Đúng), B (Sai) hoặc C (Không đề cập).",
        passageText: K4T2_PART4_PASSAGE,
        pageStart: 79,
        pageEnd: 80,
        questions: [
          {
            qNum: "Q21",
            pageNumber: 80,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "21. Victoria was visiting Switzerland for a competition.",
            answer: "A",
            explanationVi: "Đúng (A): Bài ghi 'she was at a snowboarding competition last week in Switzerland'.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q22",
            pageNumber: 80,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "22. Victoria has won many skiing competitions.",
            answer: "C",
            explanationVi: "Không đề cập (C): Cô thắng nhiều giải trượt ván tuyết (snowboarding); bài chỉ nói cô từng trượt tuyết (skied), không nhắc có thắng giải skiing không.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q23",
            pageNumber: 80,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "23. Victoria thinks that snowboarding is a difficult sport to learn.",
            answer: "B",
            explanationVi: "Sai (B): Cô nói 'It doesn't take long to learn and you can become really good in a few months.'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q24",
            pageNumber: 80,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "24. Working hard at her sport is not a problem for Victoria.",
            answer: "A",
            explanationVi: "Đúng (A): Dù tập luyện cả ngày nhưng cô nói 'But I just love doing it all!'.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q25",
            pageNumber: 80,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "25. Victoria likes competitions more than anything else.",
            answer: "B",
            explanationVi: "Sai (B): Cô nói 'free-riding, that's doing what you want when you're not in a competition, is the best thing in the world for me.'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q26",
            pageNumber: 80,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "26. Victoria thinks you should have a teacher if you want to learn snowboarding.",
            answer: "A",
            explanationVi: "Đúng (A): Cô khuyên 'You can learn quickly but you need lessons.' (cần học các buổi hướng dẫn).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q27",
            pageNumber: 80,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "27. Victoria says you can wear anything you like when you learn to snowboard.",
            answer: "B",
            explanationVi: "Sai (B): Cô nói 'It's also important to have the right clothes so you don't get wet' (phải mặc đúng loại quần áo).",
            conceptSlugs: ["reading-for-detail"],
          },
        ],
      },
      {
        partNumber: 5,
        skill: "READING",
        title: "Part 5 — Bears (Questions 28–35)",
        instructionsEn: "Read the article about bears. Choose A, B or C for each space (28–35).",
        instructionsVi: "Đọc bài về loài gấu và chọn đáp án ngữ pháp đúng (A, B hoặc C).",
        passageText: K4T2_PART5_PASSAGE,
        pageStart: 115,
        pageEnd: 116,
        questions: [
          {
            qNum: "Q28",
            pageNumber: 116,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "28. Bears are good at (28) _____ trees and they can run very fast.",
            options: [
              { label: "A", contentEn: "climbed" },
              { label: "B", contentEn: "climb" },
              { label: "C", contentEn: "climbing" },
            ],
            answer: "C",
            explanationVi: "Sau giới từ 'at' ('good at + V-ing') bắt buộc dùng V-ing → 'climbing'.",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q29",
            pageNumber: 116,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "29. ...and, (29) _____ most animals, they find food by using their noses.",
            options: [
              { label: "A", contentEn: "like" },
              { label: "B", contentEn: "from" },
              { label: "C", contentEn: "for" },
            ],
            answer: "A",
            explanationVi: "'like most animals' (giống như hầu hết các loài động vật khác).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q30",
            pageNumber: 116,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "30. ...they find food by using (30) _____ noses.",
            options: [
              { label: "A", contentEn: "them" },
              { label: "B", contentEn: "those" },
              { label: "C", contentEn: "their" },
            ],
            answer: "C",
            explanationVi: "Trước danh từ 'noses' với chủ ngữ 'they' cần tính từ sở hữu 'their'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q31",
            pageNumber: 116,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "31. The (31) _____ is the white polar bear, which is almost three metres tall.",
            options: [
              { label: "A", contentEn: "larger" },
              { label: "B", contentEn: "largest" },
              { label: "C", contentEn: "large" },
            ],
            answer: "B",
            explanationVi: "Có 'The' và so sánh trong 7 loài gấu → so sánh nhất 'The largest'.",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q32",
            pageNumber: 116,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "32. There are two kinds of black bear. (32) _____ lives in the forests of North America, and the other lives in South-East Asia.",
            options: [
              { label: "A", contentEn: "Both" },
              { label: "B", contentEn: "One" },
              { label: "C", contentEn: "He" },
            ],
            answer: "B",
            explanationVi: "Cặp đối ứng 'One ... and the other ...' (Một loài sống ở Bắc Mỹ, loài kia sống ở Đông Nam Á).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q33",
            pageNumber: 116,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "33. But not (33) _____ black bears are black.",
            options: [
              { label: "A", contentEn: "every" },
              { label: "B", contentEn: "all" },
              { label: "C", contentEn: "each" },
            ],
            answer: "B",
            explanationVi: "Sau chỗ trống là danh từ số nhiều 'black bears' → chỉ có 'all' đi với số nhiều ('not all black bears').",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q34",
            pageNumber: 116,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "34. Not (34) _____ pandas live in the forest today...",
            options: [
              { label: "A", contentEn: "many" },
              { label: "B", contentEn: "more" },
              { label: "C", contentEn: "much" },
            ],
            answer: "A",
            explanationVi: "'pandas' là danh từ đếm được số nhiều → 'Not many pandas' (không còn nhiều gấu trúc).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q35",
            pageNumber: 116,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "35. ...because (35) _____ is difficult to find food.",
            options: [
              { label: "A", contentEn: "there" },
              { label: "B", contentEn: "anything" },
              { label: "C", contentEn: "it" },
            ],
            answer: "C",
            explanationVi: "Cấu trúc chủ ngữ giả: 'it is + adj + to V' ('it is difficult to find food').",
            conceptSlugs: ["pronouns-determiners"],
          },
        ],
      },
      {
        partNumber: 6,
        skill: "WRITING",
        title: "Part 6 — Places in a Town (Questions 36–40)",
        instructionsEn: "Read the descriptions of some places in a town. What is the word for each one?",
        instructionsVi: "Đọc định nghĩa các địa điểm trong thành phố và điền đúng chính tả.",
        pageStart: 150,
        pageEnd: 150,
        questions: [
          {
            qNum: "Q36",
            pageNumber: 150,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "36. You can read books here and take them home too, if you have a special card.\nGợi ý: l _ _ _ _ _ _ (7 chữ cái)",
            answer: "library",
            explanationVi: "'library' (thư viện) — có thẻ thư viện để mượn sách về nhà.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q37",
            pageNumber: 150,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "37. In this building, you can look at interesting old things.\nGợi ý: m _ _ _ _ _ (6 chữ cái)",
            answer: "museum",
            explanationVi: "'museum' (bảo tàng) — nơi xem các hiện vật cổ.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q38",
            pageNumber: 150,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "38. If you don't want to eat at home, you can buy a meal here.\nGợi ý: r _ _ _ _ _ _ _ _ _ (10 chữ cái)",
            answer: "restaurant",
            explanationVi: "'restaurant' (nhà hàng) — nơi ăn uống bên ngoài.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q39",
            pageNumber: 150,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "39. Students are taught in classrooms here.\nGợi ý: c _ _ _ _ _ _ (7 chữ cái)",
            answer: "college",
            explanationVi: "'college' (trường cao đẳng/đại học) — nơi sinh viên học trong lớp.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q40",
            pageNumber: 150,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "40. You buy a ticket to watch a play here.\nGợi ý: t _ _ _ _ _ _ (7 chữ cái)",
            answer: "theatre",
            acceptedVariants: ["theater"],
            explanationVi: "'theatre' (nhà hát / rạp kịch — tiếng Anh-Mỹ viết 'theater') nơi xem vở kịch ('a play').",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
        ],
      },
      {
        partNumber: 7,
        skill: "WRITING",
        title: "Part 7 — Hotel Booking Letter (Questions 41–50)",
        instructionsEn: "Complete the letter. Write ONE word for each space.",
        instructionsVi: "Điền duy nhất MỘT từ tiếng Anh phù hợp vào mỗi chỗ trống.",
        passageText: K4T2_PART7_PASSAGE,
        pageStart: 163,
        pageEnd: 163,
        questions: [
          {
            qNum: "Q41",
            pageNumber: 163,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "41. I would like a room at your hotel (41) _____ three nights...",
            answer: "for",
            explanationVi: "Trước khoảng thời gian ('three nights') dùng 'for'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q42",
            pageNumber: 163,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "42. ...from September 15th (42) _____ 17th.",
            answer: "to",
            explanationVi: "Cấu trúc 'from ... to ...' (từ ngày 15 đến ngày 17 tháng 9).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q43",
            pageNumber: 163,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "43. I'd like a single room (43) _____ a shower.",
            answer: "with",
            explanationVi: "'a single room with a shower' (phòng đơn có vòi sen).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q44",
            pageNumber: 163,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "44. I also need (44) _____ telephone in my room.",
            answer: "a",
            explanationVi: "Trước danh từ đếm được số ít 'telephone' dùng mạo từ 'a'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q45",
            pageNumber: 163,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "45. Please can I (45) _____ a quiet room on the ground floor?",
            answer: "have",
            acceptedVariants: ["get"],
            explanationVi: "Lời yêu cầu lịch sự: 'Can I have a quiet room...?' (Tôi có thể đặt một phòng yên tĩnh không?).",
            conceptSlugs: ["modal-verbs-a2"],
          },
          {
            qNum: "Q46",
            pageNumber: 163,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "46. ...a quiet room on (46) _____ ground floor?",
            answer: "the",
            explanationVi: "Cụm từ cố định: 'on the ground floor' (ở tầng trệt).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q47",
            pageNumber: 163,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "47. Is (47) _____ a hotel car park?",
            answer: "there",
            explanationVi: "Câu hỏi 'Is there a...?' (Khách sạn có bãi đỗ xe không?).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q48",
            pageNumber: 163,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "48. I (48) _____ arrive at about 10.30 p.m.",
            answer: "will",
            acceptedVariants: ["shall", "'ll"],
            explanationVi: "Thông báo giờ dự kiến đến trong tương lai trước động từ nguyên mẫu 'arrive' → 'will'.",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q49",
            pageNumber: 163,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "49. What (49) _____ does the restaurant close in the evening?",
            answer: "time",
            explanationVi: "Câu hỏi giờ: 'What time does the restaurant close?'.",
            conceptSlugs: ["functional-responses"],
          },
          {
            qNum: "Q50",
            pageNumber: 163,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "50. If possible, I would like a meal (50) _____ I arrive.",
            answer: "when",
            explanationVi: "'when I arrive' (khi tôi đến nơi).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
        ],
      },
      {
        partNumber: 8,
        skill: "WRITING",
        title: "Part 8 — Book Order Form (Questions 51–55)",
        instructionsEn: "Read the book advertisement and Jane Usher's e-mail. Fill in the Book Order Form.",
        instructionsVi: "Đọc quảng cáo sách và email của Jane Usher để điền phiếu đặt sách.",
        passageText: K4T2_PART8_PASSAGE,
        pageStart: 184,
        pageEnd: 184,
        questions: [
          {
            qNum: "Q51",
            pageNumber: 184,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "51. BOOK ORDER FORM — Daytime phone number:",
            answer: "922769",
            explanationVi: "Số ban ngày ở nơi làm việc là '922769' (765541 là số nhà buổi tối).",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q52",
            pageNumber: 184,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "52. BOOK ORDER FORM — Name of book:",
            answer: "A Boy's Life",
            explanationVi: "Cuốn sách mới trên quảng cáo có tên 'A Boy's Life' (Football Families là cuốn cũ).",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q53",
            pageNumber: 184,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "53. BOOK ORDER FORM — Name of writer:",
            answer: "Mick Blake",
            explanationVi: "Tác giả cuốn sách là 'Mick Blake'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q54",
            pageNumber: 184,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "54. BOOK ORDER FORM — Price:",
            answer: "£12.99",
            acceptedVariants: ["12.99"],
            explanationVi: "Cẩn thận bẫy! Jane đoán £15 nhưng giá thật in trên quảng cáo là '£12.99'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q55",
            pageNumber: 184,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "55. BOOK ORDER FORM — Date needed by:",
            answer: "19 December",
            acceptedVariants: ["19th December", "December 19", "19 Dec"],
            explanationVi: "Jane đi nghỉ ngày 20th December nên cần sách trước ngày 19 ('by the 19th') → 19 December.",
            conceptSlugs: ["information-transfer"],
          },
        ],
      },
      {
        partNumber: 9,
        skill: "WRITING",
        title: "Part 9 — Sports Competition Note (Question 56)",
        instructionsEn: "Write a note to your English friend about a sports competition you just watched (25–35 words).",
        instructionsVi: "Viết ghi chú 25–35 từ kể về một trận thi đấu thể thao bạn vừa xem.",
        pageStart: 206,
        pageEnd: 206,
        questions: [
          {
            qNum: "Q56",
            pageNumber: 206,
            questionType: "WRITING",
            gradingMethod: "AI_EVAL",
            promptEn:
              "You have just watched a sports competition. Write a note about it to your English friend.\nSay:\n• which sport you watched\n• who you watched the competition with\n• why you liked the competition.\n\nWrite 25–35 words.",
            promptViHint: "Nêu đủ 3 ý: (1) môn thể thao nào, (2) xem cùng ai, (3) tại sao bạn thích trận đấu đó.",
            explanationVi:
              "Bài mẫu tham khảo: 'Hi Ben, Yesterday I watched a football match at the stadium with my older brother. I really liked it because both teams played fast and our favourite team won 3–2! Best, Minh.' (33 từ).",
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

  for (const testSpec of KET4_T1_T2) {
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
    console.error("Seed KET 4 T1-T2 error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
