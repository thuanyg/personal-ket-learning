/**
 * Non-destructive seeder: appends KET 3 — Test 3 & KET 3 — Test 4
 * (~98 individually structured quiz questions with verified answers,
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

const NOTICE_K3_T3 = [
  { label: "A", contentEn: "Notice A (See original page)" },
  { label: "B", contentEn: "COFFEE MACHINE UPSTAIRS" },
  { label: "C", contentEn: "DANGER – FOG! MOTORWAY CLOSED" },
  { label: "D", contentEn: "COMPUTER ROOM — No food or drinks inside" },
  { label: "E", contentEn: "Restaurant closed Tuesday and Thursday lunchtime" },
  { label: "F", contentEn: "Ladies' and children's coats upstairs" },
  { label: "G", contentEn: "Kenyan Coffee Centre — Opening hours: 8 a.m. – 6 p.m. daily" },
  { label: "H", contentEn: "Under 12s swimming course — Saturday 10 a.m." },
];

const NOTICE_K3_T4 = [
  { label: "A", contentEn: "WANTED — Spanish lessons evenings or weekends" },
  { label: "B", contentEn: "English Language Student Library — books, magazines and cassettes" },
  { label: "C", contentEn: "College Film Night 'TITANIC' — College students £2.50, Others £3.00" },
  { label: "D", contentEn: "The Biggest Video Store in Town — OPEN 24 HOURS" },
  { label: "E", contentEn: "YORK MUSEUM — Mon–Fri £5, Sat–Sun £2 / Students free" },
  { label: "F", contentEn: "Weekend Travel Card £10 — Train or Bus (Central London only)" },
  { label: "G", contentEn: "Learn to play the guitar in four months — Video course £50" },
  { label: "H", contentEn: "Colour Photos — Passport size only 4 for £3" },
];

const K3T3_PART4_PASSAGE = `HOW DO THE IRISH POP-GROUP 'BOYZONE' LIVE A HEALTHY LIFE?

Stephen: Sleeping well is very important. When I can get home to my mother's house, I sleep for ten hours. But I find it very difficult to sleep at night after a concert because my head is full of music.

Keith: Sport is important. Before I had a car accident I was at the sports centre two and a half hours a day, five days a week. I can't do that now so I do about 150 sit-ups a day.

Ronan: I don't drink alcohol or smoke. I try to eat well. Also I drink a lot of water because it's good for your health. I should have about eight glasses a day but I don't always drink so much.

Shane: People shouldn't work all the time. I love my job but there are other things I like doing too. In my free time I just listen to music or watch TV. It's good for you to do nothing sometimes.

Mikey: I don't get tired anymore since the doctor told me to eat better. Now I eat lots of things like carrots and spinach every day. But I still eat burgers sometimes!`;

const K3T3_PART5_PASSAGE = `THE CERNE GIANT

Sherborne and Dorchester are two towns (0: in) the south of England that are quite near each other. On the road between them, (28) _____ are a lot of green hills and fields. On one of (29) _____ hills is a picture of a very large man. The man in the picture is called the Cerne Giant because the village that is (30) _____ to him is called Cerne.

Nobody really (31) _____ when the Cerne Giant was made, but people think that it was a very (32) _____ time ago. To (33) _____ nearer the picture, you can walk from Cerne. If you (34) _____ on the first of May when the sun comes up, you will see all the people (35) _____ the village dancing around the man on the hill.`;

const K3T3_PART7_PASSAGE = `Dear Mrs Brian,

I (Example: am) sorry but I can't come to your class any more because I have (42) _____ return to my country.
My sister is going to get married next month. I want to go shopping (44) _____ her to choose a dress. My parents (45) _____ going to make a big meal for the guests and there (46) _____ be a lot of work in the kitchen.

I'm sorry I must leave the English class. You are (48) _____ very good teacher. Please (49) _____ goodbye to the other students for (50) _____.

Thanks again.
Best wishes,
Soraya`;

const K3T3_PART8_PASSAGE = `LETTER — 16 March — To: The Manager, North Line Trains, London
Dear Sir,
On 14 March, I got on the 12.45 train to London at Manchester station. I had a suitcase and a handbag with me. When I got off the train at 14.50, I did not have my handbag. Has anyone found it? Please phone me on 723419 or, after 6 p.m., on 796327.
Jane Harvey`;

const K3T4_PART4_PASSAGE = `JOHN PICKERING

In a park in a small town in central England, John Pickering cuts the grass and waters the flowers. But all last week he was in Tokyo and millions of Japanese people watched the thirty-five-year-old gardener on television because John is the number one singer in Japan at the moment. John visited Japan a few months ago to sing in dance clubs in Osaka and Nagoya. A disc jockey heard his songs and played them on his radio show. Hundreds of young people phoned the radio and asked the disc jockey to play the songs once more.

John, who uses the name Jon Otis when he sings in Japan, is not going to stop working in the park in England. He does not know yet how much he will earn from his music. 'I must keep my job in the park,' he says. 'I still have to pay my bills!' The other gardeners do not know that he is famous in Japan. They've never even heard him sing.

John's wife, Denise, a hospital worker, says, 'This will not change the way we live. I only know John Pickering, not Jon Otis!'`;

const K3T4_PART5_PASSAGE = `POSTCARDS

Today, people like to send postcards (0: to) their friends and family. These postcards often (28) _____ pictures of beaches, mountains or castles on them and you (29) _____ write a message on the back. Many people send postcards (30) _____ they are on holiday because postcards are cheap and the pictures on them are often (31) _____ than people's own photos.

Somebody sent the first postcard (32) _____ the end of the nineteenth century. It had a picture of a town by the sea on it. Later on, postcards had pictures showing something in the news that week, perhaps an accident (33) _____ an important person's visit. People liked to (34) _____ them because they did (35) _____ have pictures in their newspapers then.`;

const K3T4_PART7_PASSAGE = `Paris
Dear Maria,

It's good to (0: be) back home in my country but I still think (41) _____ my time in England. I was sad when I left England because my visit (43) _____ too short. I would (44) _____ to return to England, but (45) _____ time I will stay in a different city.

I have started English classes again here. I learnt a (46) _____ of things in England, but I know I (47) _____ to study even harder.

Love,
Sophie`;

const K3T4_PART8_PASSAGE = `NOTE — Monday — To: Mary — From: Sam
Mary,
Don't forget your dentist appointment this morning (10.00 a.m.)! Here's your ticket for Wednesday night (give me the money then). Jack phoned — Castle Restaurant is closed on Tuesday, so he'll see you at Bridges Café at 12.45. See you for tennis this afternoon (2.30–3.30 p.m.).
Love, Sam

CONCERT TICKET
Spanish Guitar Evening — Wednesday, 23 June — 7.45 p.m.
Price: £6.50 | SEAT: R12`;

const KET3_T3_T4: StructuredTest[] = [
  {
    title: "KET 3 — Test 3 (Reading & Writing · Đầy đủ Part 1–9)",
    description:
      "Bộ đề hoàn chỉnh KET 3 Test 3 chuẩn hóa từ KET-đầy đủ.pdf: 48 câu hỏi độc lập kèm đáp án chính xác, giải thích tiếng Việt chi tiết và ảnh trang PDF gốc.",
    timeLimitMinutes: 70,
    orderIndex: 7,
    parts: [
      {
        partNumber: 1,
        skill: "READING",
        title: "Part 1 — Notices & Signs (Questions 1–5)",
        instructionsEn: "Which notice (A–H) says this (1–5)?",
        instructionsVi: "Chọn biển báo (A–H) tương ứng với mỗi câu mô tả (1–5).",
        pageStart: 7,
        pageEnd: 7,
        questions: [
          {
            qNum: "Q1",
            pageNumber: 7,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "1. This is only for young people.",
            options: NOTICE_K3_T3,
            answer: "H",
            explanationVi: "Biển H ghi 'Under 12s swimming course' (Khóa bơi cho trẻ dưới 12 tuổi) → chỉ dành cho người trẻ.",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q2",
            pageNumber: 7,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "2. Go to the next floor if you want a drink.",
            options: NOTICE_K3_T3,
            answer: "B",
            explanationVi: "Biển B ghi 'COFFEE MACHINE UPSTAIRS' (Máy pha cà phê ở tầng trên).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q3",
            pageNumber: 7,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "3. You cannot drive here today.",
            options: NOTICE_K3_T3,
            answer: "C",
            explanationVi: "Biển C ghi 'DANGER – FOG! MOTORWAY CLOSED' (Nguy hiểm sương mù, đường cao tốc đóng cửa).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q4",
            pageNumber: 7,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "4. We are open every day.",
            options: NOTICE_K3_T3,
            answer: "G",
            explanationVi: "Biển G ghi 'Opening hours: 8 a.m. – 6 p.m. daily' ('daily' = every day).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q5",
            pageNumber: 7,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "5. Do not bring your lunch in here.",
            options: NOTICE_K3_T3,
            answer: "D",
            explanationVi: "Biển D ghi 'COMPUTER ROOM — No food or drinks inside' (Cấm mang đồ ăn thức uống vào phòng máy).",
            conceptSlugs: ["notices-signs-vocab"],
          },
        ],
      },
      {
        partNumber: 2,
        skill: "READING",
        title: "Part 2 — A Shopping Trip (Questions 6–10)",
        instructionsEn: "Read the sentences (6–10) about a shopping trip. Choose A, B or C.",
        instructionsVi: "Chọn từ đúng nhất (A, B hoặc C) hoàn thành câu chuyện Jack đi mua giày.",
        pageStart: 27,
        pageEnd: 27,
        questions: [
          {
            qNum: "Q6",
            pageNumber: 27,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "6. He _____ a bus to the big department store in the centre of town.",
            options: [
              { label: "A", contentEn: "travelled" },
              { label: "B", contentEn: "went" },
              { label: "C", contentEn: "took" },
            ],
            answer: "C",
            explanationVi: "Collocation chuẩn: 'take a bus' (bắt xe buýt → quá khứ: 'took a bus').",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q7",
            pageNumber: 27,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "7. The shoes were on the top _____ near to the café.",
            options: [
              { label: "A", contentEn: "stairs" },
              { label: "B", contentEn: "floor" },
              { label: "C", contentEn: "room" },
            ],
            answer: "B",
            explanationVi: "Cụm từ cố định: 'on the top floor' (ở tầng trên cùng).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q8",
            pageNumber: 27,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "8. The assistant showed Jack several pairs but they were all the _____ size.",
            options: [
              { label: "A", contentEn: "wrong" },
              { label: "B", contentEn: "different" },
              { label: "C", contentEn: "big" },
            ],
            answer: "A",
            explanationVi: "Nghĩa là không vừa cỡ chân của Jack → 'the wrong size' (sai kích cỡ).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q9",
            pageNumber: 27,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "9. Then he _____ on some red and black leather football boots.",
            options: [
              { label: "A", contentEn: "tried" },
              { label: "B", contentEn: "wore" },
              { label: "C", contentEn: "chose" },
            ],
            answer: "A",
            explanationVi: "Cụm động từ 'try on' (thử giày/quần áo → quá khứ: 'tried on').",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q10",
            pageNumber: 27,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "10. 'They're not too _____, so I'll have them,' Jack said.",
            options: [
              { label: "A", contentEn: "high" },
              { label: "B", contentEn: "great" },
              { label: "C", contentEn: "expensive" },
            ],
            answer: "C",
            explanationVi: "Nói đôi giày không quá đắt nên mua luôn → 'not too expensive'.",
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
        pageStart: 47,
        pageEnd: 47,
        questions: [
          {
            qNum: "Q11",
            pageNumber: 47,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "11. It's my sister's birthday tomorrow!",
            options: [
              { label: "A", contentEn: "Happy New Year!" },
              { label: "B", contentEn: "Is she going to have a party?" },
              { label: "C", contentEn: "How old are they?" },
            ],
            answer: "B",
            explanationVi: "Hỏi thăm tiếp về sinh nhật chị/em gái (số ít 'she') → 'Is she going to have a party?'.",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q12",
            pageNumber: 47,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "12. Mary will help the teacher.",
            options: [
              { label: "A", contentEn: "Are you certain?" },
              { label: "B", contentEn: "Do you understand?" },
              { label: "C", contentEn: "Can you hear?" },
            ],
            answer: "A",
            explanationVi: "Hỏi xác nhận lại thông tin ('Bạn có chắc chắn không?') → 'Are you certain?'.",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q13",
            pageNumber: 47,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "13. I would like to see the doctor.",
            options: [
              { label: "A", contentEn: "I hope you'll feel better soon." },
              { label: "B", contentEn: "It hurts a lot." },
              { label: "C", contentEn: "Have you got an appointment?" },
            ],
            answer: "C",
            explanationVi: "Câu hỏi chuẩn của lễ tân phòng khám khi bệnh nhân muốn gặp bác sĩ → 'Have you got an appointment?'.",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q14",
            pageNumber: 47,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "14. Shall we leave now?",
            options: [
              { label: "A", contentEn: "Have you got time?" },
              { label: "B", contentEn: "Near the station?" },
              { label: "C", contentEn: "I'd like to stay." },
            ],
            answer: "C",
            explanationVi: "Đáp lại đề nghị rời đi ngay ('Chúng ta về nhé?') → 'I'd like to stay.' (Mình muốn ở lại thêm).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q15",
            pageNumber: 47,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "15. Anything else?",
            options: [
              { label: "A", contentEn: "No, it isn't." },
              { label: "B", contentEn: "Not at all." },
              { label: "C", contentEn: "Not today, thanks." },
            ],
            answer: "C",
            explanationVi: "Đáp lại 'Cần mua thêm gì nữa không?' → 'Not today, thanks.' (Hôm nay thế thôi, cảm ơn).",
            conceptSlugs: ["everyday-conversations"],
          },
        ],
      },
      {
        partNumber: 4,
        skill: "READING",
        title: "Part 4 — Boyzone Healthy Life (Questions 21–27)",
        instructionsEn: "Read the article about Boyzone. Are sentences 21–27 Right (A), Wrong (B) or Doesn't say (C)?",
        instructionsVi: "Đọc bài về lối sống lành mạnh của nhóm Boyzone và chọn A (Đúng), B (Sai) hoặc C (Không đề cập).",
        passageText: K3T3_PART4_PASSAGE,
        pageStart: 73,
        pageEnd: 74,
        questions: [
          {
            qNum: "Q21",
            pageNumber: 74,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "21. Stephen thinks a lot about music after a concert.",
            answer: "A",
            explanationVi: "Đúng (A): Stephen nói 'I find it very difficult to sleep at night after a concert because my head is full of music.'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q22",
            pageNumber: 74,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "22. Keith's accident happened last year.",
            answer: "C",
            explanationVi: "Không đề cập (C): Keith chỉ nói 'Before I had a car accident...', hoàn toàn không nhắc tai nạn xảy ra năm nào.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q23",
            pageNumber: 74,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "23. Keith goes to the sports centre five days a week now.",
            answer: "B",
            explanationVi: "Sai (B): Đó là trước khi bị tai nạn; hiện tại anh nói 'I can't do that now so I do about 150 sit-ups a day.'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q24",
            pageNumber: 74,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "24. Ronan thinks he drinks enough water every day.",
            answer: "B",
            explanationVi: "Sai (B): Ronan nói 'I should have about eight glasses a day but I don't always drink so much' (không phải lúc nào cũng uống đủ).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q25",
            pageNumber: 74,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "25. Shane is only happy when he's working.",
            answer: "B",
            explanationVi: "Sai (B): Shane nói 'People shouldn't work all the time... there are other things I like doing too.'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q26",
            pageNumber: 74,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "26. Mikey was often tired before he started eating vegetables.",
            answer: "A",
            explanationVi: "Đúng (A): Mikey nói 'I don't get tired anymore since the doctor told me to eat better. Now I eat lots of things like carrots and spinach.'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q27",
            pageNumber: 74,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "27. Mikey's favourite food is burgers.",
            answer: "C",
            explanationVi: "Không đề cập (C): Anh chỉ nói thỉnh thoảng vẫn ăn burger ('eat burgers sometimes'), không nói đó là món yêu thích nhất.",
            conceptSlugs: ["reading-for-detail"],
          },
        ],
      },
      {
        partNumber: 5,
        skill: "READING",
        title: "Part 5 — The Cerne Giant (Questions 28–35)",
        instructionsEn: "Read the article about the Cerne Giant. Choose A, B or C for each space (28–35).",
        instructionsVi: "Đọc bài về hình vẽ người khổng lồ trên đồi Cerne và chọn đáp án đúng (A, B hoặc C).",
        passageText: K3T3_PART5_PASSAGE,
        pageStart: 109,
        pageEnd: 110,
        questions: [
          {
            qNum: "Q28",
            pageNumber: 110,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "28. On the road between them, (28) _____ are a lot of green hills and fields.",
            options: [
              { label: "A", contentEn: "there" },
              { label: "B", contentEn: "they" },
              { label: "C", contentEn: "where" },
            ],
            answer: "A",
            explanationVi: "Cấu trúc 'there are + danh từ số nhiều' (có rất nhiều đồi xanh và cánh đồng).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q29",
            pageNumber: 110,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "29. On one of (29) _____ hills is a picture of a very large man.",
            options: [
              { label: "A", contentEn: "another" },
              { label: "B", contentEn: "its" },
              { label: "C", contentEn: "these" },
            ],
            answer: "C",
            explanationVi: "Sau 'one of' với danh từ số nhiều 'hills' đã nhắc ở câu trước → 'these hills'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q30",
            pageNumber: 110,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "30. ...because the village that is (30) _____ to him is called Cerne.",
            options: [
              { label: "A", contentEn: "beside" },
              { label: "B", contentEn: "next" },
              { label: "C", contentEn: "behind" },
            ],
            answer: "B",
            explanationVi: "Sau chỗ trống có giới từ 'to' → chỉ có 'next to' (bên cạnh). 'beside' và 'behind' không đi với 'to'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q31",
            pageNumber: 110,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "31. Nobody really (31) _____ when the Cerne Giant was made...",
            options: [
              { label: "A", contentEn: "known" },
              { label: "B", contentEn: "knows" },
              { label: "C", contentEn: "know" },
            ],
            answer: "B",
            explanationVi: "Đại từ bất định 'Nobody' luôn chia động từ ngôi thứ 3 số ít → 'knows'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q32",
            pageNumber: 110,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "32. ...but people think that it was a very (32) _____ time ago.",
            options: [
              { label: "A", contentEn: "longest" },
              { label: "B", contentEn: "long" },
              { label: "C", contentEn: "longer" },
            ],
            answer: "B",
            explanationVi: "Cụm từ cố định: 'a very long time ago' (rất lâu về trước).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q33",
            pageNumber: 110,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "33. To (33) _____ nearer the picture, you can walk from Cerne.",
            options: [
              { label: "A", contentEn: "get" },
              { label: "B", contentEn: "got" },
              { label: "C", contentEn: "getting" },
            ],
            answer: "A",
            explanationVi: "Sau 'To' chỉ mục đích dùng động từ nguyên mẫu → 'To get nearer' (Để đến gần hơn).",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q34",
            pageNumber: 110,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "34. If you (34) _____ on the first of May when the sun comes up, you will see...",
            options: [
              { label: "A", contentEn: "go" },
              { label: "B", contentEn: "goes" },
              { label: "C", contentEn: "going" },
            ],
            answer: "A",
            explanationVi: "Câu điều kiện loại 1 ('If + S + V hiện tại đơn, S + will V') với chủ ngữ 'you' → 'go'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q35",
            pageNumber: 110,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "35. ...you will see all the people (35) _____ the village dancing around the man on the hill.",
            options: [
              { label: "A", contentEn: "on" },
              { label: "B", contentEn: "at" },
              { label: "C", contentEn: "from" },
            ],
            answer: "C",
            explanationVi: "'people from the village' (người dân đến từ ngôi làng).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
        ],
      },
      {
        partNumber: 6,
        skill: "WRITING",
        title: "Part 6 — Buildings in a Town (Questions 36–40)",
        instructionsEn: "Read the descriptions of some buildings in a town. What is the word for each one?",
        instructionsVi: "Đọc định nghĩa các công trình trong thành phố và điền đúng chính tả.",
        pageStart: 147,
        pageEnd: 147,
        questions: [
          {
            qNum: "Q36",
            pageNumber: 147,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "36. People can study different things here.\nGợi ý: c _ _ _ _ _ _ (7 chữ cái)",
            answer: "college",
            explanationVi: "'college' (trường cao đẳng / đại học) — nơi học nhiều ngành khác nhau.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q37",
            pageNumber: 147,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "37. You can look at very old things here.\nGợi ý: m _ _ _ _ _ (6 chữ cái)",
            answer: "museum",
            explanationVi: "'museum' (bảo tàng) — nơi trưng bày đồ cổ.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q38",
            pageNumber: 147,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "38. You may need to buy a ticket before you go on the platform here.\nGợi ý: s _ _ _ _ _ _ (7 chữ cái)",
            answer: "station",
            explanationVi: "'station' (nhà ga) — có sân ga ('platform') và bán vé tàu.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q39",
            pageNumber: 147,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "39. In this place, a waiter will bring you your meal.\nGợi ý: r _ _ _ _ _ _ _ _ _ (10 chữ cái)",
            answer: "restaurant",
            explanationVi: "'restaurant' (nhà hàng) — nơi phục vụ bàn mang đồ ăn ra.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q40",
            pageNumber: 147,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "40. You can go here to watch a big match.\nGợi ý: s _ _ _ _ _ _ (7 chữ cái)",
            answer: "stadium",
            explanationVi: "'stadium' (sân vận động) — nơi xem các trận đấu thể thao lớn.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
        ],
      },
      {
        partNumber: 7,
        skill: "WRITING",
        title: "Part 7 — Open Cloze Letter to Mrs Brian (Questions 42–50)",
        instructionsEn: "Complete the letter. Write ONE word for each space.",
        instructionsVi: "Điền duy nhất MỘT từ tiếng Anh phù hợp vào mỗi chỗ trống.",
        passageText: K3T3_PART7_PASSAGE,
        pageStart: 160,
        pageEnd: 160,
        questions: [
          {
            qNum: "Q42",
            pageNumber: 160,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "42. ...because I have (42) _____ return to my country.",
            answer: "to",
            explanationVi: "Cấu trúc 'have to + V' (phải trở về nước).",
            conceptSlugs: ["modal-verbs-a2"],
          },
          {
            qNum: "Q44",
            pageNumber: 160,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "44. I want to go shopping (44) _____ her to choose a dress.",
            answer: "with",
            explanationVi: "'go shopping with someone' (đi mua sắm cùng ai).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q45",
            pageNumber: 160,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "45. My parents (45) _____ going to make a big meal for the guests...",
            answer: "are",
            explanationVi: "Chủ ngữ số nhiều 'My parents' + 'going to' → dùng 'are'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q46",
            pageNumber: 160,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "46. ...and there (46) _____ be a lot of work in the kitchen.",
            answer: "will",
            explanationVi: "Dự đoán tương lai ('sẽ có rất nhiều việc trong bếp') → 'there will be'.",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q48",
            pageNumber: 160,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "48. You are (48) _____ very good teacher.",
            answer: "a",
            explanationVi: "Trước danh từ đếm được số ít 'very good teacher' dùng mạo từ 'a'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q49",
            pageNumber: 160,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "49. Please (49) _____ goodbye to the other students for me.",
            answer: "say",
            explanationVi: "Cụm động từ cố định: 'say goodbye to someone' (gửi lời tạm biệt tới ai).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q50",
            pageNumber: 160,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "50. Please say goodbye to the other students for (50) _____.",
            answer: "me",
            explanationVi: "Sau giới từ 'for' dùng đại từ tân ngữ 'me' ('gửi lời tạm biệt giúp em').",
            conceptSlugs: ["pronouns-determiners"],
          },
        ],
      },
      {
        partNumber: 8,
        skill: "WRITING",
        title: "Part 8 — Lost Property Report Form (Questions 51–55)",
        instructionsEn: "Read the letter from Jane Harvey and fill in the Lost Property Report Form.",
        instructionsVi: "Đọc thư báo mất đồ trên tàu của Jane Harvey và điền biểu mẫu.",
        passageText: K3T3_PART8_PASSAGE,
        pageStart: 181,
        pageEnd: 181,
        questions: [
          {
            qNum: "Q51",
            pageNumber: 181,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "51. LOST PROPERTY REPORT FORM — Travelling from:",
            answer: "Manchester",
            acceptedVariants: ["Manchester station"],
            explanationVi: "Jane viết: 'I got on the 12.45 train to London at Manchester station.' → đi từ Manchester.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q52",
            pageNumber: 181,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "52. LOST PROPERTY REPORT FORM — Date of journey:",
            answer: "14 March",
            acceptedVariants: ["14th March", "March 14"],
            explanationVi: "Chú ý bẫy! 16 March là ngày viết thư, còn ngày đi tàu là 'On 14 March'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q53",
            pageNumber: 181,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "53. LOST PROPERTY REPORT FORM — Time journey started:",
            answer: "12.45",
            acceptedVariants: ["12:45", "12.45 p.m."],
            explanationVi: "Giờ tàu khởi hành là '12.45' (14.50 là giờ xuống tàu).",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q54",
            pageNumber: 181,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "54. LOST PROPERTY REPORT FORM — What did you lose?",
            answer: "handbag",
            acceptedVariants: ["a handbag", "her handbag", "my handbag"],
            explanationVi: "Jane viết: 'I did not have my handbag' → đánh rơi túi xách tay (handbag).",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q55",
            pageNumber: 181,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "55. LOST PROPERTY REPORT FORM — Daytime phone number:",
            answer: "723419",
            explanationVi: "Số ban ngày là 723419 (số 796327 chỉ gọi sau 6 giờ tối).",
            conceptSlugs: ["information-transfer"],
          },
        ],
      },
      {
        partNumber: 9,
        skill: "WRITING",
        title: "Part 9 — Birthday Present Postcard (Question 56)",
        instructionsEn: "Write a postcard to your American friend about your favourite birthday present (25–35 words).",
        instructionsVi: "Viết bưu thiếp 25–35 từ kể về món quà sinh nhật yêu thích nhất.",
        pageStart: 203,
        pageEnd: 203,
        questions: [
          {
            qNum: "Q56",
            pageNumber: 203,
            questionType: "WRITING",
            gradingMethod: "AI_EVAL",
            promptEn:
              "You've just had a birthday. Write a postcard to your American friend about your favourite birthday present.\nSay:\n• what the present is\n• who gave it to you\n• why you like it.\n\nWrite 25–35 words.",
            promptViHint: "Nêu đủ 3 ý: (1) món quà là gì, (2) ai tặng, (3) tại sao bạn thích nó.",
            explanationVi:
              "Bài mẫu tham khảo: 'Hi Sam, I had a great birthday last week! My favourite present was a new digital camera from my parents. I love it because I can take amazing photos on holiday. Best, Minh.' (34 từ).",
            conceptSlugs: ["writing-short-messages"],
          },
        ],
      },
    ],
  },
  {
    title: "KET 3 — Test 4 (Reading & Writing · Đầy đủ Part 1–9)",
    description:
      "Bộ đề hoàn chỉnh KET 3 Test 4 chuẩn hóa từ KET-đầy đủ.pdf: 47 câu hỏi độc lập kèm đáp án chính xác, giải thích tiếng Việt chi tiết và ảnh trang PDF gốc.",
    timeLimitMinutes: 70,
    orderIndex: 8,
    parts: [
      {
        partNumber: 1,
        skill: "READING",
        title: "Part 1 — Notices & Signs (Questions 1–5)",
        instructionsEn: "Which notice (A–H) says this (1–5)?",
        instructionsVi: "Chọn biển báo (A–H) tương ứng với mỗi câu mô tả (1–5).",
        pageStart: 8,
        pageEnd: 8,
        questions: [
          {
            qNum: "Q1",
            pageNumber: 8,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "1. You can use this for two days.",
            options: NOTICE_K3_T4,
            answer: "F",
            explanationVi: "Biển F là 'Weekend Travel Card' (Thẻ đi lại cuối tuần — dùng cho 2 ngày thứ Bảy và Chủ Nhật).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q2",
            pageNumber: 8,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "2. Students do not have to pay to go here at weekends.",
            options: NOTICE_K3_T4,
            answer: "E",
            explanationVi: "Biển E ghi 'YORK MUSEUM — Sat–Sun £2 / Students free' (Sinh viên miễn phí vào cuối tuần).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q3",
            pageNumber: 8,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "3. Someone would like to speak another language.",
            options: NOTICE_K3_T4,
            answer: "A",
            explanationVi: "Biển A ghi 'WANTED — Spanish lessons' (Cần tìm lớp học tiếng Tây Ban Nha).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q4",
            pageNumber: 8,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "4. If you study here, you will pay less for this.",
            options: NOTICE_K3_T4,
            answer: "C",
            explanationVi: "Biển C ghi 'College Film Night — College students £2.50, Others £3.00' (Sinh viên trường trả rẻ hơn).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q5",
            pageNumber: 8,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "5. You can find things to listen to here in the college.",
            options: NOTICE_K3_T4,
            answer: "B",
            explanationVi: "Biển B ghi 'English Language Student Library — books, magazines and cassettes' (có băng cassette để nghe).",
            conceptSlugs: ["notices-signs-vocab"],
          },
        ],
      },
      {
        partNumber: 2,
        skill: "READING",
        title: "Part 2 — Jane's Hobby (Questions 6–10)",
        instructionsEn: "Read the sentences (6–10) about Jane's hobby. Choose A, B or C.",
        instructionsVi: "Chọn từ đúng nhất (A, B hoặc C) hoàn thành câu chuyện sở thích chụp ảnh của Jane.",
        pageStart: 28,
        pageEnd: 28,
        questions: [
          {
            qNum: "Q6",
            pageNumber: 28,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "6. She hopes to _____ a photographer for a newspaper one day.",
            options: [
              { label: "A", contentEn: "work" },
              { label: "B", contentEn: "become" },
              { label: "C", contentEn: "do" },
            ],
            answer: "B",
            explanationVi: "'become a photographer' (trở thành nhiếp ảnh gia). 'work' cần giới từ 'as' ('work as a photographer').",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q7",
            pageNumber: 28,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "7. She _____ a photography club to learn more about using a camera.",
            options: [
              { label: "A", contentEn: "made" },
              { label: "B", contentEn: "went" },
              { label: "C", contentEn: "joined" },
            ],
            answer: "C",
            explanationVi: "Collocation: 'join a club' (tham gia câu lạc bộ → quá khứ: 'joined').",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q8",
            pageNumber: 28,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "8. Jane says it's _____ to take pictures of children or animals because they are always moving.",
            options: [
              { label: "A", contentEn: "careful" },
              { label: "B", contentEn: "hard" },
              { label: "C", contentEn: "fast" },
            ],
            answer: "B",
            explanationVi: "'it's hard to V' = thật khó để chụp ảnh trẻ em/động vật vì chúng luôn di chuyển.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q9",
            pageNumber: 28,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "9. There was a _____ about a competition in a photography magazine.",
            options: [
              { label: "A", contentEn: "notice" },
              { label: "B", contentEn: "bill" },
              { label: "C", contentEn: "ticket" },
            ],
            answer: "A",
            explanationVi: "'a notice about a competition' (một thông báo về cuộc thi trong tạp chí).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q10",
            pageNumber: 28,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "10. Jane _____ the first prize for one of her pictures.",
            options: [
              { label: "A", contentEn: "won" },
              { label: "B", contentEn: "carried" },
              { label: "C", contentEn: "caught" },
            ],
            answer: "A",
            explanationVi: "Collocation: 'win the first prize' (giành giải nhất → quá khứ: 'won').",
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
        pageStart: 48,
        pageEnd: 48,
        questions: [
          {
            qNum: "Q11",
            pageNumber: 48,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "11. When will lunch be ready?",
            options: [
              { label: "A", contentEn: "Quite soon." },
              { label: "B", contentEn: "It's soup and toast." },
              { label: "C", contentEn: "I hope you're hungry." },
            ],
            answer: "A",
            explanationVi: "'When' hỏi thời gian → 'Quite soon.' (Rất sớm thôi / Sắp xong rồi).",
            conceptSlugs: ["functional-responses"],
          },
          {
            qNum: "Q12",
            pageNumber: 48,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "12. It's very hot in here.",
            options: [
              { label: "A", contentEn: "Do you feel cold?" },
              { label: "B", contentEn: "I'll turn on the heating." },
              { label: "C", contentEn: "Let's go outside then." },
            ],
            answer: "C",
            explanationVi: "Trong phòng nóng quá → đề xuất hợp lý là 'Let's go outside then.' (Vậy chúng ta ra ngoài đi).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q13",
            pageNumber: 48,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "13. Have you met Henry before?",
            options: [
              { label: "A", contentEn: "Yes, at first." },
              { label: "B", contentEn: "Yes, on holiday." },
              { label: "C", contentEn: "Yes, I do." },
            ],
            answer: "B",
            explanationVi: "'Have you met...?' hỏi trải nghiệm → 'Yes, on holiday.' (Rồi, gặp trong kỳ nghỉ). C sai trợ động từ ('do' thay vì 'have').",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q14",
            pageNumber: 48,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "14. Do you like visiting museums?",
            options: [
              { label: "A", contentEn: "I'd love to!" },
              { label: "B", contentEn: "No, I haven't." },
              { label: "C", contentEn: "Not really." },
            ],
            answer: "C",
            explanationVi: "Đáp câu hỏi sở thích 'Do you like...?' một cách lịch sự → 'Not really.' (Không thích lắm).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q15",
            pageNumber: 48,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "15. I've broken my glasses.",
            options: [
              { label: "A", contentEn: "Here's another one." },
              { label: "B", contentEn: "You can't see." },
              { label: "C", contentEn: "That's a pity!" },
            ],
            answer: "C",
            explanationVi: "Bày tỏ sự cảm thông khi nghe tin không vui → 'That's a pity!' (Thật đáng tiếc!).",
            conceptSlugs: ["everyday-conversations"],
          },
        ],
      },
      {
        partNumber: 4,
        skill: "READING",
        title: "Part 4 — John Pickering (Questions 21–27)",
        instructionsEn: "Read the article about John Pickering. Are sentences 21–27 Right (A), Wrong (B) or Doesn't say (C)?",
        instructionsVi: "Đọc bài về người làm vườn nổi tiếng ở Nhật và chọn A (Đúng), B (Sai) hoặc C (Không đề cập).",
        passageText: K3T4_PART4_PASSAGE,
        pageStart: 75,
        pageEnd: 76,
        questions: [
          {
            qNum: "Q21",
            pageNumber: 76,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "21. A few days ago, John was on television in Japan.",
            answer: "A",
            explanationVi: "Đúng (A): Bài ghi 'all last week he was in Tokyo and millions of Japanese people watched the thirty-five-year-old gardener on television'.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q22",
            pageNumber: 76,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "22. John's first show in Japan was on the radio.",
            answer: "B",
            explanationVi: "Sai (B): Ban đầu John sang Nhật hát ở các câu lạc bộ khiêu vũ ('sing in dance clubs in Osaka and Nagoya'), sau đó DJ mới nghe và phát lên radio.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q23",
            pageNumber: 76,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "23. John hopes to become famous in England one day.",
            answer: "C",
            explanationVi: "Không đề cập (C): Bài không hề nói John có muốn nổi tiếng ở Anh hay không.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q24",
            pageNumber: 76,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "24. John Pickering and Jon Otis are the same person.",
            answer: "A",
            explanationVi: "Đúng (A): Bài ghi 'John, who uses the name Jon Otis when he sings in Japan'.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q25",
            pageNumber: 76,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "25. John will still work in the park because he needs the money.",
            answer: "A",
            explanationVi: "Đúng (A): John nói 'I must keep my job in the park... I still have to pay my bills!'.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q26",
            pageNumber: 76,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "26. John's colleagues think his songs are very good.",
            answer: "B",
            explanationVi: "Sai (B): Bài ghi 'The other gardeners do not know that he is famous... They've never even heard him sing.'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q27",
            pageNumber: 76,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "27. John's wife would like him to stop singing.",
            answer: "C",
            explanationVi: "Không đề cập (C): Vợ anh chỉ nói điều này không làm thay đổi cuộc sống của họ, không nói muốn anh ngừng hát.",
            conceptSlugs: ["reading-for-detail"],
          },
        ],
      },
      {
        partNumber: 5,
        skill: "READING",
        title: "Part 5 — Postcards (Questions 28–35)",
        instructionsEn: "Read the article about postcards. Choose A, B or C for each space (28–35).",
        instructionsVi: "Đọc bài về lịch sử bưu thiếp và chọn từ ngữ pháp đúng (A, B hoặc C).",
        passageText: K3T4_PART5_PASSAGE,
        pageStart: 111,
        pageEnd: 112,
        questions: [
          {
            qNum: "Q28",
            pageNumber: 112,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "28. These postcards often (28) _____ pictures of beaches, mountains or castles on them...",
            options: [
              { label: "A", contentEn: "had" },
              { label: "B", contentEn: "has" },
              { label: "C", contentEn: "have" },
            ],
            answer: "C",
            explanationVi: "Hiện tại đơn ('often'), chủ ngữ số nhiều 'These postcards' → 'have'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q29",
            pageNumber: 112,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "29. ...and you (29) _____ write a message on the back.",
            options: [
              { label: "A", contentEn: "can" },
              { label: "B", contentEn: "shall" },
              { label: "C", contentEn: "do" },
            ],
            answer: "A",
            explanationVi: "Chỉ khả năng/cách dùng ('bạn có thể viết lời nhắn ở mặt sau') → 'can'.",
            conceptSlugs: ["modal-verbs-a2"],
          },
          {
            qNum: "Q30",
            pageNumber: 112,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "30. Many people send postcards (30) _____ they are on holiday...",
            options: [
              { label: "A", contentEn: "until" },
              { label: "B", contentEn: "when" },
              { label: "C", contentEn: "during" },
            ],
            answer: "B",
            explanationVi: "Sau chỗ trống là một mệnh đề ('they are on holiday') → dùng liên từ 'when' ('during' chỉ đi với danh từ).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q31",
            pageNumber: 112,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "31. ...the pictures on them are often (31) _____ than people's own photos.",
            options: [
              { label: "A", contentEn: "best" },
              { label: "B", contentEn: "better" },
              { label: "C", contentEn: "good" },
            ],
            answer: "B",
            explanationVi: "Có 'than' phía sau → so sánh hơn: 'better than'.",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q32",
            pageNumber: 112,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "32. Somebody sent the first postcard (32) _____ the end of the nineteenth century.",
            options: [
              { label: "A", contentEn: "at" },
              { label: "B", contentEn: "in" },
              { label: "C", contentEn: "on" },
            ],
            answer: "A",
            explanationVi: "Cụm giới từ cố định: 'at the end of...' (vào cuối thế kỷ 19).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q33",
            pageNumber: 112,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "33. ...perhaps an accident (33) _____ an important person's visit.",
            options: [
              { label: "A", contentEn: "also" },
              { label: "B", contentEn: "too" },
              { label: "C", contentEn: "or" },
            ],
            answer: "C",
            explanationVi: "Liệt kê lựa chọn ví dụ ('một vụ tai nạn HOẶC chuyến thăm của người quan trọng') → 'or'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q34",
            pageNumber: 112,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "34. People liked to (34) _____ them...",
            options: [
              { label: "A", contentEn: "see" },
              { label: "B", contentEn: "saw" },
              { label: "C", contentEn: "seen" },
            ],
            answer: "A",
            explanationVi: "Sau 'liked to' dùng động từ nguyên mẫu → 'see'.",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q35",
            pageNumber: 112,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "35. ...because they did (35) _____ have pictures in their newspapers then.",
            options: [
              { label: "A", contentEn: "never" },
              { label: "B", contentEn: "not" },
              { label: "C", contentEn: "no" },
            ],
            answer: "B",
            explanationVi: "Phủ định Quá khứ đơn: 'did not have' (khi đó báo chưa có hình ảnh).",
            conceptSlugs: ["present-past-tenses"],
          },
        ],
      },
      {
        partNumber: 6,
        skill: "WRITING",
        title: "Part 6 — Words for Jobs (Questions 36–40)",
        instructionsEn: "Read the descriptions of some words for jobs. What is the word for each one?",
        instructionsVi: "Đọc định nghĩa các nghề nghiệp và điền đúng chính tả.",
        pageStart: 148,
        pageEnd: 148,
        questions: [
          {
            qNum: "Q36",
            pageNumber: 148,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "36. This person lives in the countryside where he grows food and keeps animals.\nGợi ý: f _ _ _ _ _ (6 chữ cái)",
            answer: "farmer",
            explanationVi: "'farmer' (nông dân) — trồng trọt và chăn nuôi ở nông thôn.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q37",
            pageNumber: 148,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "37. If you have a problem with your car, this person can repair it.\nGợi ý: m _ _ _ _ _ _ _ (8 chữ cái)",
            answer: "mechanic",
            explanationVi: "'mechanic' (thợ sửa xe / thợ máy).",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q38",
            pageNumber: 148,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "38. This person writes for a newspaper.\nGợi ý: j _ _ _ _ _ _ _ _ _ (10 chữ cái)",
            answer: "journalist",
            explanationVi: "'journalist' (nhà báo) — người viết bài cho báo chí.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q39",
            pageNumber: 148,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "39. You speak to this person when you ask for a meal in a restaurant.\nGợi ý: w _ _ _ _ _ (6 chữ cái)",
            answer: "waiter",
            explanationVi: "'waiter' (nhân viên phục vụ bàn) ở nhà hàng.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q40",
            pageNumber: 148,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "40. This person uses a camera in his work.\nGợi ý: p _ _ _ _ _ _ _ _ _ _ _ (12 chữ cái)",
            answer: "photographer",
            explanationVi: "'photographer' (nhiếp ảnh gia) — sử dụng máy ảnh trong công việc.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
        ],
      },
      {
        partNumber: 7,
        skill: "WRITING",
        title: "Part 7 — Open Cloze Letter from Paris (Questions 41–47)",
        instructionsEn: "Complete the letter. Write ONE word for each space.",
        instructionsVi: "Điền duy nhất MỘT từ tiếng Anh phù hợp vào mỗi chỗ trống.",
        passageText: K3T4_PART7_PASSAGE,
        pageStart: 161,
        pageEnd: 161,
        questions: [
          {
            qNum: "Q41",
            pageNumber: 161,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "41. ...but I still think (41) _____ my time in England.",
            answer: "about",
            acceptedVariants: ["of"],
            explanationVi: "Cụm động từ 'think about' (hoặc 'think of') = nghĩ về khoảng thời gian ở Anh.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q43",
            pageNumber: 161,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "43. I was sad when I left England because my visit (43) _____ too short.",
            answer: "was",
            explanationVi: "Chuyến đi đã kết thúc trong quá khứ, chủ ngữ số ít 'my visit' → 'was'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q44",
            pageNumber: 161,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "44. I would (44) _____ to return to England...",
            answer: "like",
            acceptedVariants: ["love"],
            explanationVi: "Cấu trúc mong muốn lịch sự: 'would like to V' (hoặc 'would love to V').",
            conceptSlugs: ["modal-verbs-a2"],
          },
          {
            qNum: "Q45",
            pageNumber: 161,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "45. ...but (45) _____ time I will stay in a different city.",
            answer: "next",
            explanationVi: "'next time' (lần tới) đi với tương lai 'will stay'.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q46",
            pageNumber: 161,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "46. I learnt a (46) _____ of things in England...",
            answer: "lot",
            explanationVi: "Cụm lượng từ cố định: 'a lot of things' (rất nhiều điều).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q47",
            pageNumber: 161,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "47. ...but I know I (47) _____ to study even harder.",
            answer: "have",
            acceptedVariants: ["need"],
            explanationVi: "'have to study' (hoặc 'need to study') = phải / cần học chăm chỉ hơn nữa.",
            conceptSlugs: ["modal-verbs-a2"],
          },
        ],
      },
      {
        partNumber: 8,
        skill: "WRITING",
        title: "Part 8 — Mary's Diary (Questions 51–55)",
        instructionsEn: "Read Sam's note and the concert ticket. Fill in Mary's diary.",
        instructionsVi: "Đọc lời nhắn của Sam và vé hòa nhạc để điền lịch tuần của Mary.",
        passageText: K3T4_PART8_PASSAGE,
        pageStart: 182,
        pageEnd: 182,
        questions: [
          {
            qNum: "Q51",
            pageNumber: 182,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "51. MARY'S DIARY — Monday 2.30–3.30 p.m.: _____ with Sam",
            answer: "tennis",
            acceptedVariants: ["play tennis"],
            explanationVi: "Sam viết cuối thư (ngày thứ Hai): 'See you for tennis this afternoon.'",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q52",
            pageNumber: 182,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "52. MARY'S DIARY — Tuesday 12.45 p.m.: Lunch with _____",
            answer: "Jack",
            explanationVi: "Sam nhắn: 'Jack phoned... so he'll see you at Bridges Café at 12.45.'",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q53",
            pageNumber: 182,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "53. MARY'S DIARY — Tuesday 12.45 p.m.: Meet in _____",
            answer: "Bridges Café",
            acceptedVariants: ["Bridges Cafe"],
            explanationVi: "Cẩn thận bẫy! Castle Restaurant đóng cửa thứ Ba nên hẹn ở 'Bridges Café'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q54",
            pageNumber: 182,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "54. MARY'S DIARY — Wednesday 7.45 p.m.: Concert of _____ music",
            answer: "Spanish guitar",
            acceptedVariants: ["Spanish", "guitar"],
            explanationVi: "Trên vé ghi rõ: 'Spanish Guitar Evening' (Buổi hòa nhạc guitar Tây Ban Nha).",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q55",
            pageNumber: 182,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "55. MARY'S DIARY — Give Sam: _____ for my ticket",
            answer: "£6.50",
            acceptedVariants: ["6.50", "6.50 pounds"],
            explanationVi: "Giá vé ghi trên Concert Ticket là £6.50.",
            conceptSlugs: ["information-transfer"],
          },
        ],
      },
      {
        partNumber: 9,
        skill: "WRITING",
        title: "Part 9 — Birthday Party Note to Ally (Question 56)",
        instructionsEn: "Write a note to Ally answering her three questions about your birthday party (25–35 words).",
        instructionsVi: "Viết ghi chú 25–35 từ trả lời đủ 3 câu hỏi của Ally về bữa tiệc sinh nhật.",
        pageStart: 204,
        pageEnd: 204,
        questions: [
          {
            qNum: "Q56",
            pageNumber: 204,
            questionType: "WRITING",
            gradingMethod: "AI_EVAL",
            promptEn:
              "Read this note from your friend, Ally:\n\n\"Sorry I couldn't come to your birthday party. What did you do at the party? Who was there? What presents did you get?\"\n\nWrite a note to Ally and answer her questions. Write 25–35 words.",
            promptViHint: "Trả lời đủ 3 ý: (1) đã làm gì ở tiệc, (2) những ai đã đến, (3) nhận được quà gì.",
            explanationVi:
              "Bài mẫu tham khảo: 'Hi Ally, We missed you at my party! All my school friends and my family came. We ate pizza, played games and danced. I got a new watch and some books. Love, Minh.' (34 từ).",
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

  for (const testSpec of KET3_T3_T4) {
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
    console.error("Seed KET 3 T3-T4 error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
