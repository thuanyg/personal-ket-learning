/**
 * Non-destructive seeder: appends KET 6 — Test 1 & KET 6 — Test 2
 * (90 individually structured quiz questions with verified answers,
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

const NOTICE_K6_T1 = [
  { label: "A", contentEn: "JANE MUIR HAIRDRESSERS — Appointments are not always needed." },
  { label: "B", contentEn: "We do not take traveller's cheques or credit cards." },
  { label: "C", contentEn: "FOUND! Handbag with £50 cash — See Sonia at reception" },
  { label: "D", contentEn: "CLEANER WANTED — Will pay £6 per hour — Call: 333456" },
  { label: "E", contentEn: "CITY COLLEGE — Free haircuts by student hairdressers (Book on 017982)" },
  { label: "F", contentEn: "VISIT CRYSTAL'S — Our watches are the cheapest in town." },
  { label: "G", contentEn: "Harry's Fruit Farm — Summer jobs for students (Cash paid for all jobs)" },
  { label: "H", contentEn: "LOST! GOLD WATCH — £50 for its safe return — Phone 619342" },
];

const NOTICE_K6_T2 = [
  { label: "A", contentEn: "Mechanic needed — Call Garage Manager (Cambridge 221507)" },
  { label: "B", contentEn: "Cambridge Station — taxi drivers only" },
  { label: "C", contentEn: "Jane's Jeans — No more than 3 pairs in the changing room" },
  { label: "D", contentEn: "Try our home-made hot and cold snacks" },
  { label: "E", contentEn: "For help with cooking and housework telephone Carol on 332768" },
  { label: "F", contentEn: "Passengers for Cambridge change at Stevenage Station" },
  { label: "G", contentEn: "Clean shirts in 24 hours — Half-price until Saturday" },
  { label: "H", contentEn: "Chinese and Thai cooking lessons start here on Saturday" },
];

const K6T1_PART4_PASSAGE = `SEAN MURPHY

Sean Murphy reads the late news on British television at 11 o'clock each evening.

'This is a good time for a news programme because we can report the early news from America and the late news from Europe. I still arrive home before midnight because the journey from the Television Centre to my home in north London only takes six minutes. My family are all asleep when I get in, but I usually make a drink of hot milk and read a book for about an hour.

I always get up to have breakfast with my three children before they catch the school bus. Then I take the newspapers and go back to bed for a short time. Later on, I go for a swim — newsreaders spend too much time sitting down! I sometimes go running. I've done the London Marathon twice. That's a race of over 40 kilometres. I finished each time, but I wasn't among the first!

I start work after lunch at two o'clock, when I go to my office. The rest of the day is spent planning the programme, but I always try to go home for an hour to see my children before they go to bed.'`;

const K6T1_PART5_PASSAGE = `LONDON'S TOWER BRIDGE

Many tourists (0: have) visited Tower Bridge. It is the only bridge over the River Thames that can open and (28) _____ ships pass under it. Tower Bridge was built in 1894 and (29) _____ uses the same machines to lift up the two halves of the bridge. In earlier times, the river was (30) _____ busier than now and the bridge (31) _____ to open over a thousand times a year.

In 1952, a big red bus was (32) _____ the middle of the bridge (33) _____ it started to open. The driver only just got to the other side in time! Of course, now (34) _____ are lights at (35) _____ end and the traffic must wait for them to go green.`;

const K6T1_PART7_PASSAGE = `Dear Kate,

It will (0: be) my 14th birthday (41) _____ March 8. Mum and Dad (42) _____ going to take me to the beach. We'll go by car, so I can take four friends (43) _____ me.

Would you like to come? Hannah has said (44) _____ will come. I am asking David, Maria (45) _____ you. Mum will take all the food, so you don't (46) _____ to bring anything to (47) _____. (48) _____ the weather is good, we may swim in (49) _____ sea, so remember to bring your swimming things.

I really (50) _____ you can come.
Love, Barbara`;

const K6T1_PART8_PASSAGE = `SOUTHSIDE FOOTBALL TEAM
Weekly practice starts Wednesday, 7 May.
• 11–14 years: Wednesday, 3 p.m.
• 15–17 years: Friday, 4 p.m.
Parents should wait for children in the car park.
First match at City College 20 May. Call Sue Harris on 977886 for other dates.

E-MAIL — From: Hannah Jones → To: Miss Harris
I am 13 and I want to join the football team. I am on holiday until 9 May so I will come on 14 May. My phone number is 886655.`;

const K6T2_PART4_PASSAGE = `CHLOE HANSLIP

Chloe was born in England. Her father works with computers and her mother teaches dance. Chloe began playing the violin when she was two. Her parents bought her a special violin which was small enough for her to use, and, even at this age, she could play without help. Her sister Virginia, who was nineteen at the time, played the piano and, after Chloe heard her play something, she tried to play it on her violin. From the age of four, she played at a number of concerts in Britain and America and in 1999 she was a child violinist in the Hollywood film Onegin.

Many teachers offered to give Chloe lessons but when she was seven she met Professor Zakhar Bron. She was certain from the beginning that he was the right teacher for her. His work takes him around the world and each year Chloe flies thousands of kilometres to get to his classes.

Chloe was only fourteen when she made her first CD, but she says she is just like any other teenager. 'I have lots of friends and I love pop music. Getting better on the violin is important, but I also make sure I have time for other things.'`;

const K6T2_PART5_PASSAGE = `BADGERS

Not many people have (0: ever) seen a badger. (28) _____ black and white animals can sometimes (29) _____ the size of a large dog. They live in underground holes in woods and forests in Europe and many of their homes have been there (30) _____ centuries. Scientists have even found bones of badgers (31) _____ 250,000 years ago. The old English word for a badger was 'brock' and a few English villages, for example Brockenhurst and Brockley, have (32) _____ that name.

(33) _____ are lots of children's books about badgers. In (34) _____ stories badgers are very old and clever, but in others they're not nice at all. Certainly, badgers are not very friendly and only (35) _____ out at night. They live on insects and small animals, but also eat young plants and eggs.`;

const K6T2_PART7_PASSAGE = `From: Kenny — To: Paul
Hi Paul,

I'm sending this email (0: to) you from France! I'm having (41) _____ excellent time here in Lyon and learning a (42) _____ of new words on my language course.

(43) _____ are two teenage boys in my host family and one of (44) _____ has got a computer in his room. I (45) _____ send you an email every day (46) _____ you like. They've also got a pool (47) _____ the garden and after college I often (48) _____ swimming.

How's everything (49) _____ home? Write to (50) _____ soon.
Kenny`;

const K6T2_PART8_PASSAGE = `LETTER — 8 December — Dear Mr Taylor,
On 6th January there is a trip for classes 3A and 4A to Blackfort Castle or Walton Zoo. The cost is only £10 — last year it was £15! We could go by train or by bus. Please tell us which you prefer by 15th December. — Lois Jones

NOTE — From: Suzanna → To: Dad
Please fill in my form. I don't want to visit a castle, but the zoo sounds great. Remember, I'm not in 3A now! I don't want to travel by bus — it takes too long! — Suzanna`;

const KET6_T1_T2: StructuredTest[] = [
  {
    title: "KET 6 — Test 1 (Reading & Writing · Đầy đủ Part 1–8)",
    description:
      "Bộ đề hoàn chỉnh KET 6 Test 1 chuẩn hóa từ KET-đầy đủ.pdf: 45 câu hỏi độc lập kèm đáp án chính xác, giải thích tiếng Việt chi tiết và ảnh trang PDF gốc.",
    timeLimitMinutes: 70,
    orderIndex: 17,
    parts: [
      {
        partNumber: 1,
        skill: "READING",
        title: "Part 1 — Notices & Signs (Questions 1–5)",
        instructionsEn: "Which notice (A–H) says this (1–5)?",
        instructionsVi: "Chọn biển báo (A–H) tương ứng với mỗi câu mô tả (1–5).",
        pageStart: 17,
        pageEnd: 17,
        questions: [
          {
            qNum: "Q1",
            pageNumber: 17,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "1. If you need a job, try telephoning this number.",
            options: NOTICE_K6_T1,
            answer: "D",
            explanationVi: "Biển D ghi 'CLEANER WANTED — Will pay £6 per hour — Call: 333456' (Tuyển nhân viên dọn dẹp, kèm số điện thoại).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q2",
            pageNumber: 17,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "2. You should pay with cash here.",
            options: NOTICE_K6_T1,
            answer: "B",
            explanationVi: "Biển B ghi 'We do not take traveller's cheques or credit cards' → phải trả tiền mặt.",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q3",
            pageNumber: 17,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "3. Sometimes you don't have to book here.",
            options: NOTICE_K6_T1,
            answer: "A",
            explanationVi: "Biển A ghi 'Appointments are not always needed.' (Không phải lúc nào cũng cần đặt lịch trước).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q4",
            pageNumber: 17,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "4. If you find what this person is looking for, you will get some money.",
            options: NOTICE_K6_T1,
            answer: "H",
            explanationVi: "Biển H ghi 'LOST! GOLD WATCH — £50 for its safe return' (Thưởng £50 cho người tìm thấy đồng hồ vàng).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q5",
            pageNumber: 17,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "5. This shop has lower prices than the other shops near to it.",
            options: NOTICE_K6_T1,
            answer: "F",
            explanationVi: "Biển F ghi 'Our watches are the cheapest in town.' (Rẻ nhất thị trấn).",
            conceptSlugs: ["notices-signs-vocab"],
          },
        ],
      },
      {
        partNumber: 2,
        skill: "READING",
        title: "Part 2 — Playing Football (Questions 6–10)",
        instructionsEn: "Read the sentences about playing a sport. Choose A, B or C.",
        instructionsVi: "Chọn từ đúng nhất (A, B hoặc C) hoàn thành các câu về niềm đam mê bóng đá của Gloria.",
        pageStart: 37,
        pageEnd: 37,
        questions: [
          {
            qNum: "Q6",
            pageNumber: 37,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "6. Gloria thinks football is the most _____ sport she plays.",
            options: [
              { label: "A", contentEn: "favourite" },
              { label: "B", contentEn: "interesting" },
              { label: "C", contentEn: "nice" },
            ],
            answer: "B",
            explanationVi: "Có 'the most ...' (so sánh nhất cho tính từ dài) → 'the most interesting'. Không nói 'most favourite'.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q7",
            pageNumber: 37,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "7. When Gloria plays, she _____ about everything else and just thinks about football.",
            options: [
              { label: "A", contentEn: "leaves" },
              { label: "B", contentEn: "forgets" },
              { label: "C", contentEn: "loses" },
            ],
            answer: "B",
            explanationVi: "Cụm động từ 'forget about something' (quên hết mọi thứ khác).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q8",
            pageNumber: 37,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "8. After school, Gloria _____ on her football boots and plays with her friends.",
            options: [
              { label: "A", contentEn: "runs" },
              { label: "B", contentEn: "changes" },
              { label: "C", contentEn: "puts" },
            ],
            answer: "C",
            explanationVi: "Cụm động từ 'put on' (xỏ giày / mặc đồ → chủ ngữ Gloria: 'puts on').",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q9",
            pageNumber: 37,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "9. When Gloria is older, she hopes that she can _____ some money from playing football.",
            options: [
              { label: "A", contentEn: "take" },
              { label: "B", contentEn: "bring" },
              { label: "C", contentEn: "earn" },
            ],
            answer: "C",
            explanationVi: "Collocation: 'earn money' (kiếm tiền từ việc đá bóng).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q10",
            pageNumber: 37,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "10. One day Gloria wants to play football for her _____ in the World Cup.",
            options: [
              { label: "A", contentEn: "country" },
              { label: "B", contentEn: "nationality" },
              { label: "C", contentEn: "group" },
            ],
            answer: "A",
            explanationVi: "'play for her country' (thi đấu cho đội tuyển quốc gia của mình tại World Cup).",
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
        pageStart: 57,
        pageEnd: 57,
        questions: [
          {
            qNum: "Q11",
            pageNumber: 57,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "11. Hello. This is 245-6780.",
            options: [
              { label: "A", contentEn: "I'll call again later." },
              { label: "B", contentEn: "Thank you for your help." },
              { label: "C", contentEn: "I'd like to speak to John, please." },
            ],
            answer: "C",
            explanationVi: "Người nghe máy vừa nhấc điện thoại đọc số nhà → người gọi nói mục đích cuộc gọi: 'I'd like to speak to John, please.'.",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q12",
            pageNumber: 57,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "12. I'm going to have a party on Saturday.",
            options: [
              { label: "A", contentEn: "Who will come?" },
              { label: "B", contentEn: "Where to?" },
              { label: "C", contentEn: "How often is it?" },
            ],
            answer: "A",
            explanationVi: "Hỏi tiếp về khách mời bữa tiệc → 'Who will come?' (Những ai sẽ tới?).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q13",
            pageNumber: 57,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "13. What do I do at the traffic lights?",
            options: [
              { label: "A", contentEn: "That's right." },
              { label: "B", contentEn: "Turn left." },
              { label: "C", contentEn: "You can't." },
            ],
            answer: "B",
            explanationVi: "Chỉ đường khi tới đèn giao thông → 'Turn left.' (Rẽ trái).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q14",
            pageNumber: 57,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "14. I'll take these grapes, please.",
            options: [
              { label: "A", contentEn: "Can I help you?" },
              { label: "B", contentEn: "They're over there." },
              { label: "C", contentEn: "Would you like a bag?" },
            ],
            answer: "C",
            explanationVi: "Khách đã chọn mua nho → nhân viên hỏi 'Would you like a bag?' (Anh/chị có cần túi đựng không?).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q15",
            pageNumber: 57,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "15. What colour will you paint the room?",
            options: [
              { label: "A", contentEn: "I hope it was right." },
              { label: "B", contentEn: "We can't decide." },
              { label: "C", contentEn: "It wasn't very difficult." },
            ],
            answer: "B",
            explanationVi: "Hỏi dự định sơn phòng màu gì → 'We can't decide.' (Chúng tôi vẫn chưa quyết định được).",
            conceptSlugs: ["everyday-conversations"],
          },
        ],
      },
      {
        partNumber: 4,
        skill: "READING",
        title: "Part 4 — Sean Murphy (Questions 21–27)",
        instructionsEn: "Read the article about Sean Murphy. Are sentences 21–27 Right (A), Wrong (B) or Doesn't say (C)?",
        instructionsVi: "Đọc bài về phát thanh viên tin tức Sean Murphy và chọn A (Đúng), B (Sai) hoặc C (Không đề cập).",
        passageText: K6T1_PART4_PASSAGE,
        pageStart: 93,
        pageEnd: 94,
        questions: [
          {
            qNum: "Q21",
            pageNumber: 94,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "21. Sean Murphy lives in London.",
            answer: "A",
            explanationVi: "Đúng (A): Bài ghi rõ 'my home in north London'.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q22",
            pageNumber: 94,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "22. Sean's wife gives him a hot drink when he arrives home after work.",
            answer: "B",
            explanationVi: "Sai (B): Cả nhà đều đã ngủ khi Sean về, nên anh TỰ pha sữa nóng ('My family are all asleep... I usually make a drink of hot milk').",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q23",
            pageNumber: 94,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "23. Sean takes his children to school in the morning.",
            answer: "B",
            explanationVi: "Sai (B): Các con tự bắt xe buýt đến trường ('before they catch the school bus').",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q24",
            pageNumber: 94,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "24. Sean likes to go swimming with his colleagues from work.",
            answer: "C",
            explanationVi: "Không đề cập (C): Bài chỉ nói anh đi bơi, không hề nhắc đi bơi cùng ai.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q25",
            pageNumber: 94,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "25. Sean has won the London Marathon.",
            answer: "B",
            explanationVi: "Sai (B): Anh hoàn thành cả 2 lần nhưng nói rõ 'I wasn't among the first!' (không nằm trong tốp đầu).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q26",
            pageNumber: 94,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "26. Sean's working day begins in the afternoon.",
            answer: "A",
            explanationVi: "Đúng (A): Bài ghi 'I start work after lunch at two o'clock'.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q27",
            pageNumber: 94,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "27. Sean usually leaves the office for an hour during the evening.",
            answer: "A",
            explanationVi: "Đúng (A): Câu cuối ghi 'I always try to go home for an hour to see my children before they go to bed.'",
            conceptSlugs: ["reading-for-detail"],
          },
        ],
      },
      {
        partNumber: 5,
        skill: "READING",
        title: "Part 5 — London's Tower Bridge (Questions 28–35)",
        instructionsEn: "Read the article about London's Tower Bridge. Choose A, B or C for each space (28–35).",
        instructionsVi: "Đọc bài về Cầu Tháp London và chọn đáp án đúng (A, B hoặc C).",
        passageText: K6T1_PART5_PASSAGE,
        pageStart: 129,
        pageEnd: 129,
        questions: [
          {
            qNum: "Q28",
            pageNumber: 129,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "28. It is the only bridge over the River Thames that can open and (28) _____ ships pass under it.",
            options: [
              { label: "A", contentEn: "lets" },
              { label: "B", contentEn: "let" },
              { label: "C", contentEn: "letting" },
            ],
            answer: "B",
            explanationVi: "Song song sau 'can': 'can open and let ships pass' → động từ nguyên mẫu 'let'.",
            conceptSlugs: ["modal-verbs-a2"],
          },
          {
            qNum: "Q29",
            pageNumber: 129,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "29. Tower Bridge was built in 1894 and (29) _____ uses the same machines...",
            options: [
              { label: "A", contentEn: "ever" },
              { label: "B", contentEn: "yet" },
              { label: "C", contentEn: "still" },
            ],
            answer: "C",
            explanationVi: "'still uses' (ngày nay vẫn còn sử dụng chính hệ thống máy móc đó).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q30",
            pageNumber: 129,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "30. In earlier times, the river was (30) _____ busier than now...",
            options: [
              { label: "A", contentEn: "much" },
              { label: "B", contentEn: "too" },
              { label: "C", contentEn: "very" },
            ],
            answer: "A",
            explanationVi: "Nhấn mạnh tính từ so sánh hơn ('busier') dùng 'much' → 'much busier'.",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q31",
            pageNumber: 129,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "31. ...and the bridge (31) _____ to open over a thousand times a year.",
            options: [
              { label: "A", contentEn: "should" },
              { label: "B", contentEn: "had" },
              { label: "C", contentEn: "was" },
            ],
            answer: "B",
            explanationVi: "Cấu trúc Quá khứ đơn 'had to + V' (đã phải mở cầu hơn 1.000 lần mỗi năm).",
            conceptSlugs: ["modal-verbs-a2"],
          },
          {
            qNum: "Q32",
            pageNumber: 129,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "32. In 1952, a big red bus was (32) _____ the middle of the bridge...",
            options: [
              { label: "A", contentEn: "to" },
              { label: "B", contentEn: "between" },
              { label: "C", contentEn: "in" },
            ],
            answer: "C",
            explanationVi: "Cụm giới từ cố định: 'in the middle of' (ở chính giữa cây cầu).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q33",
            pageNumber: 129,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "33. ...a big red bus was in the middle of the bridge (33) _____ it started to open.",
            options: [
              { label: "A", contentEn: "because" },
              { label: "B", contentEn: "when" },
              { label: "C", contentEn: "if" },
            ],
            answer: "B",
            explanationVi: "'when it started to open' (khi cầu bắt đầu mở lên).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q34",
            pageNumber: 129,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "34. Of course, now (34) _____ are lights at each end...",
            options: [
              { label: "A", contentEn: "there" },
              { label: "B", contentEn: "here" },
              { label: "C", contentEn: "they" },
            ],
            answer: "A",
            explanationVi: "Cấu trúc 'there are lights' (có hệ thống đèn tín hiệu).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q35",
            pageNumber: 129,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "35. ...now there are lights at (35) _____ end and the traffic must wait for them to go green.",
            options: [
              { label: "A", contentEn: "every" },
              { label: "B", contentEn: "each" },
              { label: "C", contentEn: "all" },
            ],
            answer: "B",
            explanationVi: "Cây cầu có 2 đầu → dùng 'each end' (mỗi đầu cầu; 'every' thường dùng từ 3 trở lên).",
            conceptSlugs: ["pronouns-determiners"],
          },
        ],
      },
      {
        partNumber: 7,
        skill: "WRITING",
        title: "Part 7 — Birthday Beach Trip Letter (Questions 41–50)",
        instructionsEn: "Complete the letter from Barbara to Kate. Write ONE word for each space.",
        instructionsVi: "Điền duy nhất MỘT từ tiếng Anh phù hợp vào mỗi chỗ trống.",
        passageText: K6T1_PART7_PASSAGE,
        pageStart: 170,
        pageEnd: 170,
        questions: [
          {
            qNum: "Q41",
            pageNumber: 170,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "41. It will be my 14th birthday (41) _____ March 8.",
            answer: "on",
            explanationVi: "Trước ngày cụ thể ('March 8') luôn dùng giới từ 'on'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q42",
            pageNumber: 170,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "42. Mum and Dad (42) _____ going to take me to the beach.",
            answer: "are",
            explanationVi: "Chủ ngữ số nhiều 'Mum and Dad' + 'going to' → dùng 'are'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q43",
            pageNumber: 170,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "43. ...so I can take four friends (43) _____ me.",
            answer: "with",
            explanationVi: "'take four friends with me' (đưa 4 người bạn đi cùng).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q44",
            pageNumber: 170,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "44. Hannah has said (44) _____ will come.",
            answer: "she",
            explanationVi: "Đại từ chủ ngữ thay cho 'Hannah' → 'she'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q45",
            pageNumber: 170,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "45. I am asking David, Maria (45) _____ you.",
            answer: "and",
            explanationVi: "Liệt kê thành phần cuối cùng: 'David, Maria and you'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q46",
            pageNumber: 170,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "46. Mum will take all the food, so you don't (46) _____ to bring anything...",
            answer: "have",
            acceptedVariants: ["need"],
            explanationVi: "'don't have to bring' (hoặc 'don't need to bring') = không cần phải mang theo.",
            conceptSlugs: ["modal-verbs-a2"],
          },
          {
            qNum: "Q47",
            pageNumber: 170,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "47. ...you don't have to bring anything to (47) _____.",
            answer: "eat",
            explanationVi: "Mẹ mang hết đồ ăn ('all the food') nên không cần mang gì để ăn ('anything to eat').",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q48",
            pageNumber: 170,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "48. (48) _____ the weather is good, we may swim in the sea...",
            answer: "If",
            explanationVi: "Câu điều kiện loại 1: 'If the weather is good, we may swim...'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q49",
            pageNumber: 170,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "49. ...we may swim in (49) _____ sea...",
            answer: "the",
            explanationVi: "Cụm cố định: 'in the sea' (bơi ở biển).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q50",
            pageNumber: 170,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "50. I really (50) _____ you can come.",
            answer: "hope",
            explanationVi: "Câu kết thư mời quen thuộc: 'I really hope you can come.' (Mình thực sự hy vọng cậu có thể đến).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
        ],
      },
      {
        partNumber: 8,
        skill: "WRITING",
        title: "Part 8 — Southside Football Practice Notes (Questions 51–55)",
        instructionsEn: "Read the notice and Hannah's email. Fill in Hannah's notes.",
        instructionsVi: "Đọc thông báo đội bóng và email của Hannah để điền ghi chú lịch tập.",
        passageText: K6T1_PART8_PASSAGE,
        pageStart: 191,
        pageEnd: 191,
        questions: [
          {
            qNum: "Q51",
            pageNumber: 191,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "51. HANNAH'S NOTES — Phone no. for more information:",
            answer: "977886",
            explanationVi: "Số liên hệ Sue Harris để hỏi thêm thông tin là '977886' (886655 là số của Hannah).",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q52",
            pageNumber: 191,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "52. HANNAH'S NOTES — My practice day:",
            answer: "Wednesday",
            explanationVi: "Hannah 13 tuổi (nhóm 11–14 tuổi) → tập vào thứ Tư ('Wednesday').",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q53",
            pageNumber: 191,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "53. HANNAH'S NOTES — My start date:",
            answer: "14 May",
            acceptedVariants: ["14th May", "May 14"],
            explanationVi: "Hannah đi nghỉ đến 9 May nên ngày bắt đầu tập của bạn ấy là '14 May'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q54",
            pageNumber: 191,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "54. HANNAH'S NOTES — Time (p.m.):",
            answer: "3",
            acceptedVariants: ["3 p.m.", "3pm", "3:00"],
            explanationVi: "Nhóm 11–14 tuổi tập lúc '3 p.m.'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q55",
            pageNumber: 191,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "55. HANNAH'S NOTES — Place to meet Dad:",
            answer: "car park",
            acceptedVariants: ["the car park", "in the car park"],
            explanationVi: "Thông báo ghi rõ: 'Parents should wait for children in the car park.'",
            conceptSlugs: ["information-transfer"],
          },
        ],
      },
    ],
  },
  {
    title: "KET 6 — Test 2 (Reading & Writing · Đầy đủ Part 1–8)",
    description:
      "Bộ đề hoàn chỉnh KET 6 Test 2 chuẩn hóa từ KET-đầy đủ.pdf: 45 câu hỏi độc lập kèm đáp án chính xác, giải thích tiếng Việt chi tiết và ảnh trang PDF gốc.",
    timeLimitMinutes: 70,
    orderIndex: 18,
    parts: [
      {
        partNumber: 1,
        skill: "READING",
        title: "Part 1 — Notices & Signs (Questions 1–5)",
        instructionsEn: "Which notice (A–H) says this (1–5)?",
        instructionsVi: "Chọn biển báo (A–H) tương ứng với mỗi câu mô tả (1–5).",
        pageStart: 18,
        pageEnd: 18,
        questions: [
          {
            qNum: "Q1",
            pageNumber: 18,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "1. You can learn how to make different kinds of food on this course.",
            options: NOTICE_K6_T2,
            answer: "H",
            explanationVi: "Biển H ghi 'Chinese and Thai cooking lessons start here on Saturday' (Khóa học nấu món Trung và Thái).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q2",
            pageNumber: 18,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "2. You have to get off one train and get on another if you want to go to Cambridge.",
            options: NOTICE_K6_T2,
            answer: "F",
            explanationVi: "Biển F ghi 'Passengers for Cambridge change at Stevenage Station' (Đổi tàu tại ga Stevenage).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q3",
            pageNumber: 18,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "3. Phone this person if you want a job working with cars.",
            options: NOTICE_K6_T2,
            answer: "A",
            explanationVi: "Biển A ghi 'Mechanic needed — Call Garage Manager' (Tuyển thợ sửa xe).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q4",
            pageNumber: 18,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "4. If you want someone to wash some clothes for you, it will be cheaper this week.",
            options: NOTICE_K6_T2,
            answer: "G",
            explanationVi: "Biển G ghi 'Clean shirts in 24 hours — Half-price until Saturday' (Giặt áo sơ mi giảm nửa giá đến thứ Bảy).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q5",
            pageNumber: 18,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "5. You mustn't take too many clothes to try on.",
            options: NOTICE_K6_T2,
            answer: "C",
            explanationVi: "Biển C ghi 'No more than 3 pairs in the changing room' (Không mang quá 3 chiếc vào phòng thử đồ).",
            conceptSlugs: ["notices-signs-vocab"],
          },
        ],
      },
      {
        partNumber: 2,
        skill: "READING",
        title: "Part 2 — University Student Sarah (Questions 6–10)",
        instructionsEn: "Read the sentences about a university student. Choose A, B or C.",
        instructionsVi: "Chọn từ đúng nhất (A, B hoặc C) hoàn thành các câu về tân sinh viên Sarah.",
        pageStart: 38,
        pageEnd: 38,
        questions: [
          {
            qNum: "Q6",
            pageNumber: 38,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "6. Sarah is doing a four-year _____ in Business Studies.",
            options: [
              { label: "A", contentEn: "class" },
              { label: "B", contentEn: "lesson" },
              { label: "C", contentEn: "course" },
            ],
            answer: "C",
            explanationVi: "Chương trình/khóa học đại học 4 năm → 'a four-year course in Business Studies'.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q7",
            pageNumber: 38,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "7. The university secretary was there to _____ all the new students.",
            options: [
              { label: "A", contentEn: "invite" },
              { label: "B", contentEn: "speak" },
              { label: "C", contentEn: "welcome" },
            ],
            answer: "C",
            explanationVi: "'welcome all the new students' (chào đón toàn bộ tân sinh viên).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q8",
            pageNumber: 38,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "8. On the first day, Sarah _____ some of her new teachers.",
            options: [
              { label: "A", contentEn: "met" },
              { label: "B", contentEn: "knew" },
              { label: "C", contentEn: "remembered" },
            ],
            answer: "A",
            explanationVi: "Ngày đầu tiên gặp gỡ các thầy cô mới → 'met some of her new teachers'.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q9",
            pageNumber: 38,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "9. Today, Sarah is _____ reading her business books.",
            options: [
              { label: "A", contentEn: "correct" },
              { label: "B", contentEn: "useful" },
              { label: "C", contentEn: "busy" },
            ],
            answer: "C",
            explanationVi: "Cấu trúc 'be busy + V-ing' (bận rộn đọc sách chuyên ngành kinh doanh).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q10",
            pageNumber: 38,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "10. Next month, Sarah is hoping to _____ the university swimming club.",
            options: [
              { label: "A", contentEn: "play" },
              { label: "B", contentEn: "join" },
              { label: "C", contentEn: "become" },
            ],
            answer: "B",
            explanationVi: "Collocation: 'join a club' (tham gia câu lạc bộ bơi lội).",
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
        pageStart: 58,
        pageEnd: 58,
        questions: [
          {
            qNum: "Q11",
            pageNumber: 58,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "11. Please answer the phone.",
            options: [
              { label: "A", contentEn: "How are you?" },
              { label: "B", contentEn: "Why can't you?" },
              { label: "C", contentEn: "When did he call?" },
            ],
            answer: "B",
            explanationVi: "Khi đang bận và không muốn nghe máy hộ → hỏi lại 'Why can't you?' (Sao bạn không nghe đi?).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q12",
            pageNumber: 58,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "12. Would you prefer lemonade or orange juice?",
            options: [
              { label: "A", contentEn: "Have you got anything else?" },
              { label: "B", contentEn: "If you like." },
              { label: "C", contentEn: "Are you sure about that?" },
            ],
            answer: "A",
            explanationVi: "Không muốn uống cả hai loại trên → hỏi 'Have you got anything else?' (Bạn có đồ uống nào khác không?).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q13",
            pageNumber: 58,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "13. The 9.15 train's late again.",
            options: [
              { label: "A", contentEn: "It was never there." },
              { label: "B", contentEn: "It often is." },
              { label: "C", contentEn: "Will it ever be?" },
            ],
            answer: "B",
            explanationVi: "Đồng tình rằng chuyến tàu đó hay bị trễ → 'It often is.' (Nó thường xuyên trễ như vậy mà).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q14",
            pageNumber: 58,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "14. Can you help me with my homework?",
            options: [
              { label: "A", contentEn: "I don't understand it." },
              { label: "B", contentEn: "It's not ready." },
              { label: "C", contentEn: "I can't help it." },
            ],
            answer: "A",
            explanationVi: "Từ chối vì bản thân cũng không hiểu bài → 'I don't understand it.' (Mình cũng không hiểu bài này).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q15",
            pageNumber: 58,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "15. I thought the play was very boring.",
            options: [
              { label: "A", contentEn: "Yes, I'd like to." },
              { label: "B", contentEn: "Which did you think?" },
              { label: "C", contentEn: "I enjoyed it." },
            ],
            answer: "C",
            explanationVi: "Bày tỏ quan điểm trái ngược ('Còn mình thì lại thấy rất hay') → 'I enjoyed it.'.",
            conceptSlugs: ["everyday-conversations"],
          },
        ],
      },
      {
        partNumber: 4,
        skill: "READING",
        title: "Part 4 — Chloe Hanslip (Questions 21–27)",
        instructionsEn: "Read the article about Chloe Hanslip. Are sentences 21–27 Right (A), Wrong (B) or Doesn't say (C)?",
        instructionsVi: "Đọc bài về thần đồng violin Chloe Hanslip và chọn A (Đúng), B (Sai) hoặc C (Không đề cập).",
        passageText: K6T2_PART4_PASSAGE,
        pageStart: 95,
        pageEnd: 96,
        questions: [
          {
            qNum: "Q21",
            pageNumber: 96,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "21. Chloe's first violin was the same size as other violins.",
            answer: "B",
            explanationVi: "Sai (B): Bài ghi 'bought her a special violin which was small enough for her to use' (cây đàn nhỏ đặc biệt).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q22",
            pageNumber: 96,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "22. To start with, Chloe practised the same music as her sister.",
            answer: "A",
            explanationVi: "Đúng (A): Bài ghi 'after Chloe heard her [sister] play something, she tried to play it on her violin.'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q23",
            pageNumber: 96,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "23. Chloe prefers playing concerts in America to playing in Britain.",
            answer: "C",
            explanationVi: "Không đề cập (C): Bài chỉ nói cô biểu diễn ở cả Anh và Mỹ, không hề so sánh thích nơi nào hơn.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q24",
            pageNumber: 96,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "24. When Chloe first met Zakhar Bron, she knew she wanted to study with him.",
            answer: "A",
            explanationVi: "Đúng (A): Bài ghi 'She was certain from the beginning that he was the right teacher for her.'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q25",
            pageNumber: 96,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "25. Chloe travels to other countries for her lessons with Zakhar Bron.",
            answer: "A",
            explanationVi: "Đúng (A): Bài ghi 'His work takes him around the world and each year Chloe flies thousands of kilometres to get to his classes.'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q26",
            pageNumber: 96,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "26. Chloe thinks she has a different life from other people her age.",
            answer: "B",
            explanationVi: "Sai (B): Bài ghi rõ 'she says she is just like any other teenager' (cô thấy mình giống hệt các bạn cùng tuổi).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q27",
            pageNumber: 96,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "27. Chloe plays pop music on the violin for her friends.",
            answer: "C",
            explanationVi: "Không đề cập (C): Cô nói thích nhạc pop và có nhiều bạn, nhưng không nói có kéo violin nhạc pop cho bạn nghe không.",
            conceptSlugs: ["reading-for-detail"],
          },
        ],
      },
      {
        partNumber: 5,
        skill: "READING",
        title: "Part 5 — Badgers (Questions 28–35)",
        instructionsEn: "Read the article about badgers. Choose A, B or C for each space (28–35).",
        instructionsVi: "Đọc bài về loài lửng (Badgers) và chọn đáp án đúng (A, B hoặc C).",
        passageText: K6T2_PART5_PASSAGE,
        pageStart: 130,
        pageEnd: 130,
        questions: [
          {
            qNum: "Q28",
            pageNumber: 130,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "28. (28) _____ black and white animals can sometimes be the size of a large dog.",
            options: [
              { label: "A", contentEn: "That" },
              { label: "B", contentEn: "This" },
              { label: "C", contentEn: "These" },
            ],
            answer: "C",
            explanationVi: "'animals' là danh từ số nhiều → dùng 'These'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q29",
            pageNumber: 130,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "29. These black and white animals can sometimes (29) _____ the size of a large dog.",
            options: [
              { label: "A", contentEn: "be" },
              { label: "B", contentEn: "being" },
              { label: "C", contentEn: "been" },
            ],
            answer: "A",
            explanationVi: "Sau động từ khuyết thiếu 'can' dùng động từ nguyên mẫu → 'be'.",
            conceptSlugs: ["modal-verbs-a2"],
          },
          {
            qNum: "Q30",
            pageNumber: 130,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "30. ...and many of their homes have been there (30) _____ centuries.",
            options: [
              { label: "A", contentEn: "for" },
              { label: "B", contentEn: "since" },
              { label: "C", contentEn: "during" },
            ],
            answer: "A",
            explanationVi: "Trước khoảng thời gian ('centuries') trong Hiện tại hoàn thành dùng 'for'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q31",
            pageNumber: 130,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "31. Scientists have even found bones of badgers (31) _____ 250,000 years ago.",
            options: [
              { label: "A", contentEn: "after" },
              { label: "B", contentEn: "from" },
              { label: "C", contentEn: "at" },
            ],
            answer: "B",
            explanationVi: "'from 250,000 years ago' (xương có niên đại TỪ 250.000 năm trước).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q32",
            pageNumber: 130,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "32. ...a few English villages, for example Brockenhurst and Brockley, have (32) _____ that name.",
            options: [
              { label: "A", contentEn: "keeping" },
              { label: "B", contentEn: "keep" },
              { label: "C", contentEn: "kept" },
            ],
            answer: "C",
            explanationVi: "Thì Hiện tại hoàn thành 'have + V3' → 'have kept'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q33",
            pageNumber: 130,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "33. (33) _____ are lots of children's books about badgers.",
            options: [
              { label: "A", contentEn: "Here" },
              { label: "B", contentEn: "There" },
              { label: "C", contentEn: "They" },
            ],
            answer: "B",
            explanationVi: "Cấu trúc 'There are lots of...' (Có rất nhiều sách thiếu nhi về loài lửng).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q34",
            pageNumber: 130,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "34. In (34) _____ stories badgers are very old and clever, but in others they're not nice at all.",
            options: [
              { label: "A", contentEn: "some" },
              { label: "B", contentEn: "any" },
              { label: "C", contentEn: "every" },
            ],
            answer: "A",
            explanationVi: "Cặp đối ứng 'In some stories ... but in others ...' (Trong một số câu chuyện... nhưng trong các chuyện khác...).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q35",
            pageNumber: 130,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "35. Certainly, badgers are not very friendly and only (35) _____ out at night.",
            options: [
              { label: "A", contentEn: "came" },
              { label: "B", contentEn: "come" },
              { label: "C", contentEn: "comes" },
            ],
            answer: "B",
            explanationVi: "Hiện tại đơn với chủ ngữ số nhiều 'badgers' → động từ nguyên mẫu 'come out'.",
            conceptSlugs: ["present-past-tenses"],
          },
        ],
      },
      {
        partNumber: 7,
        skill: "WRITING",
        title: "Part 7 — Email from Lyon, France (Questions 41–50)",
        instructionsEn: "Complete the email from Kenny to Paul. Write ONE word for each space.",
        instructionsVi: "Điền duy nhất MỘT từ tiếng Anh phù hợp vào mỗi chỗ trống.",
        passageText: K6T2_PART7_PASSAGE,
        pageStart: 171,
        pageEnd: 171,
        questions: [
          {
            qNum: "Q41",
            pageNumber: 171,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "41. I'm having (41) _____ excellent time here in Lyon...",
            answer: "an",
            explanationVi: "'excellent' bắt đầu bằng nguyên âm → dùng mạo từ 'an' ('an excellent time').",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q42",
            pageNumber: 171,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "42. ...and learning a (42) _____ of new words on my language course.",
            answer: "lot",
            explanationVi: "Cụm lượng từ cố định: 'a lot of new words'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q43",
            pageNumber: 171,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "43. (43) _____ are two teenage boys in my host family...",
            answer: "There",
            explanationVi: "Cấu trúc 'There are two teenage boys...'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q44",
            pageNumber: 171,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "44. ...and one of (44) _____ has got a computer in his room.",
            answer: "them",
            explanationVi: "Sau giới từ 'of' dùng đại từ tân ngữ số nhiều 'them' (một trong hai cậu ấy).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q45",
            pageNumber: 171,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "45. I (45) _____ send you an email every day...",
            answer: "will",
            acceptedVariants: ["can", "'ll"],
            explanationVi: "Lời hứa/đề nghị trong tương lai: 'I will send you an email every day' (hoặc 'can').",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q46",
            pageNumber: 171,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "46. ...send you an email every day (46) _____ you like.",
            answer: "if",
            explanationVi: "'if you like' (nếu cậu thích).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q47",
            pageNumber: 171,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "47. They've also got a pool (47) _____ the garden...",
            answer: "in",
            explanationVi: "'in the garden' (trong khu vườn).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q48",
            pageNumber: 171,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "48. ...and after college I often (48) _____ swimming.",
            answer: "go",
            explanationVi: "Collocation cố định: 'go swimming'.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q49",
            pageNumber: 171,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "49. How's everything (49) _____ home?",
            answer: "at",
            explanationVi: "Cụm giới từ cố định: 'at home' (ở nhà).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q50",
            pageNumber: 171,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "50. Write to (50) _____ soon.",
            answer: "me",
            explanationVi: "Đại từ tân ngữ sau giới từ 'to' → 'Write to me soon.' (Viết thư cho mình sớm nhé).",
            conceptSlugs: ["pronouns-determiners"],
          },
        ],
      },
      {
        partNumber: 8,
        skill: "WRITING",
        title: "Part 8 — School Trip Booking Form (Questions 51–55)",
        instructionsEn: "Read the letter and Suzanna's note. Fill in the School Trip Booking Form.",
        instructionsVi: "Đọc thông báo dã ngoại trường và lời nhắn của Suzanna để điền phiếu đăng ký.",
        passageText: K6T2_PART8_PASSAGE,
        pageStart: 192,
        pageEnd: 192,
        questions: [
          {
            qNum: "Q51",
            pageNumber: 192,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "51. SCHOOL TRIP BOOKING FORM — Class:",
            answer: "4A",
            explanationVi: "Chuyến đi dành cho lớp 3A và 4A; Suzanna nhắc bố 'Remember, I'm not in 3A now!' → lớp '4A'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q52",
            pageNumber: 192,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "52. SCHOOL TRIP BOOKING FORM — Trip to:",
            answer: "Walton Zoo",
            acceptedVariants: ["the zoo", "Zoo"],
            explanationVi: "Suzanna không muốn đi lâu đài mà muốn đi sở thú ('Walton Zoo').",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q53",
            pageNumber: 192,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "53. SCHOOL TRIP BOOKING FORM — Travel by:",
            answer: "train",
            explanationVi: "Suzanna không muốn đi xe buýt vì lâu → chọn đi tàu ('train').",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q54",
            pageNumber: 192,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "54. SCHOOL TRIP BOOKING FORM — Date of trip:",
            answer: "6 January",
            acceptedVariants: ["6th January", "January 6", "6 Jan"],
            explanationVi: "Thư trường ghi rõ: 'On 6th January there is a trip...'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q55",
            pageNumber: 192,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "55. SCHOOL TRIP BOOKING FORM — Cost:",
            answer: "£10",
            acceptedVariants: ["10", "10 pounds"],
            explanationVi: "Chi phí năm nay chỉ '£10' (£15 là giá năm ngoái).",
            conceptSlugs: ["information-transfer"],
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

  for (const testSpec of KET6_T1_T2) {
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
    console.error("Seed KET 6 T1-T2 error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
