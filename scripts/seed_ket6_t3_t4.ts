/**
 * Non-destructive seeder: appends KET 6 — Test 3 & KET 6 — Test 4
 * (80 individually structured quiz questions with verified answers,
 * Vietnamese explanations, and original PDF WebP page references).
 * Completes all 20/20 Reading & Writing tests from KET-đầy đủ.pdf!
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

const NOTICE_K6_T3 = [
  { label: "A", contentEn: "MUSEUM OF TRAVEL AND TRANSPORT — Entrance free for children" },
  { label: "B", contentEn: "Please show your ticket at the museum entrance" },
  { label: "C", contentEn: "GET CHEAPER TICKETS WITH A FAMILY RAILCARD" },
  { label: "D", contentEn: "NO TRAINS TODAY BECAUSE OF VERY HIGH WINDS" },
  { label: "E", contentEn: "TRAIN TICKETS WILL COST MORE FROM 1ST JANUARY" },
  { label: "F", contentEn: "8.30 LONDON TRAIN DELAYED BECAUSE OF FOG" },
  { label: "G", contentEn: "DO NOT GET ON THE TRAIN WITHOUT A TICKET" },
  { label: "H", contentEn: "TICKET OFFICE CLOSED — BUY YOUR TICKET ON THE TRAIN" },
];

const NOTICE_K6_T4 = [
  { label: "A", contentEn: "For times of afternoon coach trips, please ask hotel receptionist" },
  { label: "B", contentEn: "Telephone: 2222 for motorway news and 2223 for airport information" },
  { label: "C", contentEn: "Many children's toys and books half price — This weekend only!" },
  { label: "D", contentEn: "Ask your waiter for our under-12s' menu" },
  { label: "E", contentEn: "HARRISONS DEPARTMENT STORE — NEW SEASON'S JACKETS – LOWEST PRICES IN TOWN" },
  { label: "F", contentEn: "Star Restaurant — Children's Party Room — Open at weekends — Bookings 791053" },
  { label: "G", contentEn: "For cheap day return tickets, you must travel after 10am" },
  { label: "H", contentEn: "JENNI'S AIRPORT TAXIS (433587) — 24 hours / 7 days a week" },
];

const K6T3_PART4_PASSAGE = `Rob Stone and the school play

Last week, Rob Stone, the famous British actor and star of many Hollywood films, had a party for his 53rd birthday. Rob invited a lot of other actors to his beautiful home for his party. After dinner, he stood up and spoke to everyone there. He told them about something that happened when he was at school 40 years ago. As a schoolboy, Rob loved the theatre and he was very happy when he had his first part in a play. It was a very sad play by Shakespeare, the sixteenth-century English writer.

Rob played the part of an old man who had to die on stage. He practised and practised to become good at the part. He had to lie on a bed, say a few sad words of goodbye to his sons and then shout in pain and die.

Like all the other parents, Mr and Mrs Stone came to watch their son in the play. Rob told his guests, 'I shall never forget that evening. It was terrible. As I died, I could hear my father laughing! I still remember now how bad I felt and I have not asked my father to one of my plays since.'`;

const K6T3_PART5_PASSAGE = `DOLPHINS

People love dolphins because (0: they) are beautiful to watch and friendly. Dolphins are also (28) _____ of the cleverest animals and are just as clever as dogs. (29) _____ is possible to teach them in the same way we teach monkeys and dogs. Some people (30) _____ believe that dolphins have a special way of (31) _____ to each other.

(32) _____ many other sea animals and fish, dolphins are in danger. Many dolphins are caught (33) _____ mistake in fishing nets, but a (34) _____ greater problem is that thousands of dolphins (35) _____ dying because the sea is no longer clean enough.`;

const K6T3_PART7_PASSAGE = `My name is Sara Lewis and I am fourteen (0: years) old. I live in the centre (41) _____ Toronto, Canada. When I grow up, I want to (42) _____ an actress. My father (43) _____ not think this is a good idea! He is a doctor and he wants (44) _____ to study medicine at university. But I know I won't like medicine. I have science lessons at school and (45) _____ are very boring.

I (46) _____ like to travel all around the world. I (47) _____ only been to Europe once. We usually spend our holidays in Canada but (48) _____ year we may visit Australia. Please (49) _____ an email to tell me (50) _____ your life.`;

const K6T3_PART8_PASSAGE = `Rose Cottage
Northfleet
26 March

To: Weston University Library

My teacher, Robin Gibson, has told me to read Understanding Science before my exam on 17th April. I am on holiday in Northfleet at the moment but I'll return to my home at 22 King's Road, Weston on 9th April. I'd like to get the book the next day and keep it for one week. It's by S J Renshaw. Thank you.

Mary Jones

---
Weston University Library — Reservation Form
Name of book: Understanding Science
(51) Name of writer: _____
(52) When do you want the book?: _____
(53) For how long?: _____
(54) Student's name: _____
(55) Student's address: _____`;

const K6T4_PART4_PASSAGE = `The missing cups

When I was young, my parents moved from California to Illinois with me and my two sisters. We all helped my mother pack everything from our old house into boxes. Inside three of the boxes were my grandmother's special cups, bowls and plates. They were special because my grandmother, a clever artist, painted them herself with a lovely pattern of blue flowers.

Sadly, one of those three boxes was lost. We never got the cups, but the plates and bowls arrived safely. We used them on special days in the year, like birthdays. We remembered those cups and were sad that we did not have them any more.

Ten years later, I decided to go to university in California. In my first summer there, a friend asked me to spend the day at an antique market with her. At first, I didn't want to go, but I finally agreed and we had a great day there looking around. There were many old and interesting things for sale. We were just leaving when I saw a woman selling twelve beautiful cups with a pattern of blue flowers. I looked closely and saw they were my grandmother's cups!`;

const K6T4_PART5_PASSAGE = `Ships – faster and bigger

The first people to build ships (0: were) the Egyptians 5000 years ago. They used (28) _____ to travel on the River Nile, the longest river in Africa.

In the sixteenth century, people from Europe travelled thousands of kilometres in large ships. (29) _____ was important that they found new ways around the world. Life was hard for these sailors and on the journey (30) _____ died because they often didn't have (31) _____ food.

In the nineteenth century, ships called 'clippers' (32) _____ tea from China to Britain and wool from Australia to the USA. In very strong winds, clippers could sail 650 kilometres (33) _____ day.

In modern times, the largest ships are oil tankers. (34) _____ of these are 400 metres long (35) _____ the sailors have to use bicycles to travel round the ship!`;

const K6T4_PART8_PASSAGE = `Language Courses:
- French: Monday evening
- German: Thursday evening
- Portuguese: Tuesday afternoon
- Spanish: Wednesday evening
Afternoon Classes: 2.30–4.30 p.m.
Evening Classes: 6.30–8.30 p.m.

---
Email to International Language School:
I come from Australia and I teach French to businessmen. I want to start learning Portuguese because next year I am going to work in Brazil. I am free after 1 p.m. on Tuesdays and Thursdays. Can I book a place on one of your courses?
Cheryl Harvey

---
International Language School — Course Booking Form
Full name: Cheryl Harvey
(51) Nationality: _____
(52) Occupation: _____
(53) Name of course: _____
(54) Day: _____
(55) Starting time: _____`;

const TESTS: StructuredTest[] = [
  // =========================================================================
  // KET 6 — TEST 3
  // =========================================================================
  {
    title: "KET 6 — Test 3 (Reading & Writing)",
    description:
      "Bộ đề hoàn chỉnh Cambridge KET 6 Test 3 gồm 45 câu hỏi chuẩn hóa (Part 1, 2, 3, 4, 5, 7, 8) kèm đáp án chuẩn, giải thích chi tiết tiếng Việt và ảnh trang PDF gốc.",
    timeLimitMinutes: 70,
    orderIndex: 19,
    parts: [
      {
        partNumber: 1,
        skill: "READING",
        title: "Part 1 — Notices & Signs (Questions 1–5)",
        instructionsEn: "Which notice (A–H) says this (1–5)?",
        instructionsVi:
          "Đọc 5 câu mô tả (1–5) và chọn biển báo (A–H) có ý nghĩa tương ứng.",
        passageText:
          "NOTICES (A–H):\n" +
          NOTICE_K6_T3.map((n) => `${n.label}. ${n.contentEn}`).join("\n"),
        pageStart: 19,
        pageEnd: 19,
        questions: [
          {
            qNum: "Q1",
            pageNumber: 19,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "1. You cannot travel by railway until tomorrow.",
            options: NOTICE_K6_T3,
            answer: "D",
            explanationVi:
              "Biển D ghi 'NO TRAINS TODAY BECAUSE OF VERY HIGH WINDS' (Hôm nay không có tàu hỏa do gió rất mạnh) → Không thể đi tàu hỏa cho đến ngày mai.",
            conceptSlugs: ["notices-signs-comprehension", "modal-verbs-a2"],
          },
          {
            qNum: "Q2",
            pageNumber: 19,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "2. Children and parents travel for less with this.",
            options: NOTICE_K6_T3,
            answer: "C",
            explanationVi:
              "Biển C ghi 'GET CHEAPER TICKETS WITH A FAMILY RAILCARD' (Mua vé rẻ hơn với thẻ tàu gia đình) → Trẻ em và bố mẹ đi lại rẻ hơn với thẻ này.",
            conceptSlugs: ["notices-signs-comprehension", "comparatives-superlatives"],
          },
          {
            qNum: "Q3",
            pageNumber: 19,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "3. You must pay before you travel on this.",
            options: NOTICE_K6_T3,
            answer: "G",
            explanationVi:
              "Biển G ghi 'DO NOT GET ON THE TRAIN WITHOUT A TICKET' (Không lên tàu khi chưa có vé) → Bạn phải mua vé/trả tiền trước khi đi.",
            conceptSlugs: ["notices-signs-comprehension", "modal-verbs-a2"],
          },
          {
            qNum: "Q4",
            pageNumber: 19,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "4. Only adults pay to go in here.",
            options: NOTICE_K6_T3,
            answer: "A",
            explanationVi:
              "Biển A ghi 'MUSEUM OF TRAVEL AND TRANSPORT — Entrance free for children' (Trẻ em được vào cửa miễn phí) → Chỉ người lớn phải trả tiền vào cửa.",
            conceptSlugs: ["notices-signs-comprehension"],
          },
          {
            qNum: "Q5",
            pageNumber: 19,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "5. This is late because of bad weather.",
            options: NOTICE_K6_T3,
            answer: "F",
            explanationVi:
              "Biển F ghi '8.30 LONDON TRAIN DELAYED BECAUSE OF FOG' (Tàu 8h30 đi London bị hoãn do sương mù) → Bị muộn vì thời tiết xấu.",
            conceptSlugs: ["notices-signs-comprehension"],
          },
        ],
      },
      {
        partNumber: 2,
        skill: "READING",
        title: "Part 2 — Sentence Vocabulary (Questions 6–10)",
        instructionsEn:
          "Read the sentences about working as a waitress. Choose the best word (A, B or C) for each space.",
        instructionsVi:
          "Đọc 5 câu về công việc phục vụ bàn của Indira và chọn từ phù hợp nhất (A, B hoặc C).",
        pageStart: 39,
        pageEnd: 39,
        questions: [
          {
            qNum: "Q6",
            pageNumber: 39,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "6. Indira has to _____ the customers and take them to a table.",
            options: [
              { label: "A", contentEn: "welcome" },
              { label: "B", contentEn: "arrive" },
              { label: "C", contentEn: "invite" },
            ],
            answer: "A",
            explanationVi:
              "'welcome the customers' = chào đón khách hàng. 'arrive' (đến nơi) là nội động từ, 'invite' (mời) không hợp ngữ cảnh phục vụ nhà hàng.",
            conceptSlugs: ["vocabulary-collocations-a2"],
          },
          {
            qNum: "Q7",
            pageNumber: 39,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "7. The customers _____ what they want to eat and Indira writes it down in a notebook.",
            options: [
              { label: "A", contentEn: "speak" },
              { label: "B", contentEn: "ask" },
              { label: "C", contentEn: "choose" },
            ],
            answer: "C",
            explanationVi:
              "'choose what they want to eat' = chọn món họ muốn ăn. 'speak' và 'ask' không phù hợp với cấu trúc câu.",
            conceptSlugs: ["vocabulary-collocations-a2"],
          },
          {
            qNum: "Q8",
            pageNumber: 39,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "8. Indira can _____ any extra money which customers leave for her on the table.",
            options: [
              { label: "A", contentEn: "change" },
              { label: "B", contentEn: "keep" },
              { label: "C", contentEn: "check" },
            ],
            answer: "B",
            explanationVi:
              "'keep any extra money' = giữ lấy tiền boa (tip) mà khách để lại trên bàn cho cô ấy.",
            conceptSlugs: ["vocabulary-collocations-a2"],
          },
          {
            qNum: "Q9",
            pageNumber: 39,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "9. If Indira has lunch at the restaurant, she doesn't have to _____ for her food.",
            options: [
              { label: "A", contentEn: "buy" },
              { label: "B", contentEn: "spend" },
              { label: "C", contentEn: "pay" },
            ],
            answer: "C",
            explanationVi:
              "Cụm cố định 'pay for something' (trả tiền cho thứ gì). 'buy' đi trực tiếp với danh từ (buy food), 'spend' đi với 'on' (spend money on).",
            conceptSlugs: ["vocabulary-collocations-a2", "prepositions-time-place"],
          },
          {
            qNum: "Q10",
            pageNumber: 39,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "10. In a few years, Indira _____ to study Food Science at university.",
            options: [
              { label: "A", contentEn: "hopes" },
              { label: "B", contentEn: "likes" },
              { label: "C", contentEn: "decides" },
            ],
            answer: "A",
            explanationVi:
              "'In a few years, Indira hopes to study...' = Trong vài năm nữa, Indira hy vọng sẽ học ngành Khoa học Thực phẩm ở đại học.",
            conceptSlugs: ["vocabulary-collocations-a2"],
          },
        ],
      },
      {
        partNumber: 3,
        skill: "READING",
        title: "Part 3 — Conversations (Questions 11–15)",
        instructionsEn:
          "Complete the five conversations. Mark A, B or C on your answer sheet.",
        instructionsVi:
          "Chọn câu đáp lại tự nhiên và phù hợp nhất (A, B hoặc C) cho mỗi đoạn hội thoại ngắn.",
        pageStart: 59,
        pageEnd: 59,
        questions: [
          {
            qNum: "Q11",
            pageNumber: 59,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "11. Which shirt do you prefer?",
            options: [
              { label: "A", contentEn: "They're both great." },
              { label: "B", contentEn: "Not so much." },
              { label: "C", contentEn: "It's too big." },
            ],
            answer: "A",
            explanationVi:
              "Hỏi 'Bạn thích chiếc áo sơ mi nào hơn?' → Đáp tự nhiên nhất là 'They're both great.' (Cả hai chiếc đều đẹp/tuyệt cả).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q12",
            pageNumber: 59,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "12. David isn't very well.",
            options: [
              { label: "A", contentEn: "What's the matter with him?" },
              { label: "B", contentEn: "How long does he take?" },
              { label: "C", contentEn: "Why did he do it?" },
            ],
            answer: "A",
            explanationVi:
              "Khi ai đó nói 'David không được khỏe' → Câu hỏi thăm sức khỏe chuẩn là 'What's the matter with him?' (Anh ấy bị làm sao thế?).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q13",
            pageNumber: 59,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "13. How do you know my sister?",
            options: [
              { label: "A", contentEn: "We'll meet outside the cinema." },
              { label: "B", contentEn: "We're in the same class." },
              { label: "C", contentEn: "She's got blue eyes." },
            ],
            answer: "B",
            explanationVi:
              "Hỏi 'Sao bạn biết chị/em gái tôi?' → Đáp 'We're in the same class.' (Chúng tôi học cùng lớp).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q14",
            pageNumber: 59,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "14. I hope Andrew will get here soon.",
            options: [
              { label: "A", contentEn: "I hope he hasn't." },
              { label: "B", contentEn: "He usually gets it." },
              { label: "C", contentEn: "I'm sure he will." },
            ],
            answer: "C",
            explanationVi:
              "'Tôi hy vọng Andrew sẽ sớm đến đây.' → Đáp trấn an 'I'm sure he will.' (Tôi chắc là anh ấy sẽ đến sớm thôi — đồng nhất trợ động từ 'will').",
            conceptSlugs: ["everyday-conversations", "future-will-going-to"],
          },
          {
            qNum: "Q15",
            pageNumber: 59,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "15. Who phoned me?",
            options: [
              { label: "A", contentEn: "It's Anne speaking." },
              { label: "B", contentEn: "Sorry, I forgot to ask." },
              { label: "C", contentEn: "I don't know your name." },
            ],
            answer: "B",
            explanationVi:
              "Hỏi 'Ai vừa gọi điện cho tôi thế?' → Đáp hợp lý nhất là 'Sorry, I forgot to ask.' (Xin lỗi, tôi quên hỏi tên rồi).",
            conceptSlugs: ["everyday-conversations"],
          },
        ],
      },
      {
        partNumber: 4,
        skill: "READING",
        title: "Part 4 — Reading Comprehension: Rob Stone (Questions 21–27)",
        instructionsEn:
          "Read the article about Rob Stone. Are sentences 21–27 'Right' (A) or 'Wrong' (B)? If there is not enough information, choose 'Doesn't say' (C).",
        instructionsVi:
          "Đọc bài viết về nam diễn viên Rob Stone và chọn Đúng (A), Sai (B) hoặc Không có thông tin (C).",
        passageText: K6T3_PART4_PASSAGE,
        pageStart: 97,
        pageEnd: 98,
        questions: [
          {
            qNum: "Q21",
            pageNumber: 98,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "21. Rob Stone went to a restaurant for his birthday.",
            options: [
              { label: "A", contentEn: "Right" },
              { label: "B", contentEn: "Wrong" },
              { label: "C", contentEn: "Doesn't say" },
            ],
            answer: "B",
            explanationVi:
              "Sai (Wrong). Bài viết nêu rõ: 'Rob invited a lot of other actors to his beautiful home for his party' — anh ấy tổ chức tiệc sinh nhật tại nhà mình chứ không phải ở nhà hàng.",
            conceptSlugs: ["reading-right-wrong-doesnt-say"],
          },
          {
            qNum: "Q22",
            pageNumber: 98,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn:
              "22. Rob talked to a few of his guests about his time at school.",
            options: [
              { label: "A", contentEn: "Right" },
              { label: "B", contentEn: "Wrong" },
              { label: "C", contentEn: "Doesn't say" },
            ],
            answer: "B",
            explanationVi:
              "Sai (Wrong). Bài viết ghi: 'After dinner, he stood up and spoke to everyone there' (nói chuyện với tất cả mọi người có mặt, không phải chỉ một vài khách).",
            conceptSlugs: ["reading-right-wrong-doesnt-say"],
          },
          {
            qNum: "Q23",
            pageNumber: 98,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn:
              "23. Rob preferred Shakespeare's plays to those of any other writer.",
            options: [
              { label: "A", contentEn: "Right" },
              { label: "B", contentEn: "Wrong" },
              { label: "C", contentEn: "Doesn't say" },
            ],
            answer: "C",
            explanationVi:
              "Không có thông tin (Doesn't say). Bài chỉ nói vở kịch đầu tiên anh đóng là của Shakespeare, không hề so sánh xem anh có thích kịch của Shakespeare hơn các tác giả khác hay không.",
            conceptSlugs: ["reading-right-wrong-doesnt-say"],
          },
          {
            qNum: "Q24",
            pageNumber: 98,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn:
              "24. Rob tried very hard to act well in the school play.",
            options: [
              { label: "A", contentEn: "Right" },
              { label: "B", contentEn: "Wrong" },
              { label: "C", contentEn: "Doesn't say" },
            ],
            answer: "A",
            explanationVi:
              "Đúng (Right). Bài viết ghi: 'He practised and practised to become good at the part' (Anh ấy luyện tập đi luyện tập lại để diễn tốt vai này).",
            conceptSlugs: ["reading-right-wrong-doesnt-say"],
          },
          {
            qNum: "Q25",
            pageNumber: 98,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn:
              "25. The old man that Rob played died at the end of the play.",
            options: [
              { label: "A", contentEn: "Right" },
              { label: "B", contentEn: "Wrong" },
              { label: "C", contentEn: "Doesn't say" },
            ],
            answer: "C",
            explanationVi:
              "Không có thông tin (Doesn't say). Bài chỉ nói nhân vật ông lão phải chết trên sân khấu, không nhắc đến việc cảnh đó xảy ra ở cuối vở kịch hay giữa vở kịch.",
            conceptSlugs: ["reading-right-wrong-doesnt-say"],
          },
          {
            qNum: "Q26",
            pageNumber: 98,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "26. Rob's father made his son unhappy at the play.",
            options: [
              { label: "A", contentEn: "Right" },
              { label: "B", contentEn: "Wrong" },
              { label: "C", contentEn: "Doesn't say" },
            ],
            answer: "A",
            explanationVi:
              "Đúng (Right). Rob kể: 'As I died, I could hear my father laughing! I still remember now how bad I felt' (Tôi vẫn nhớ lúc đó mình cảm thấy tệ đến mức nào).",
            conceptSlugs: ["reading-right-wrong-doesnt-say"],
          },
          {
            qNum: "Q27",
            pageNumber: 98,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn:
              "27. Rob never invited his father to watch him act again.",
            options: [
              { label: "A", contentEn: "Right" },
              { label: "B", contentEn: "Wrong" },
              { label: "C", contentEn: "Doesn't say" },
            ],
            answer: "A",
            explanationVi:
              "Đúng (Right). Câu cuối cùng ghi: 'I have not asked my father to one of my plays since' (Từ đó đến nay tôi chưa bao giờ mời bố đến xem vở kịch nào của mình nữa).",
            conceptSlugs: ["reading-right-wrong-doesnt-say"],
          },
        ],
      },
      {
        partNumber: 5,
        skill: "READING",
        title: "Part 5 — Grammar Cloze: Dolphins (Questions 28–35)",
        instructionsEn:
          "Read the article about dolphins. Choose the best word (A, B or C) for each space.",
        instructionsVi:
          "Đọc bài viết về loài cá heo và chọn từ ngữ pháp đúng nhất (A, B hoặc C) cho từng chỗ trống (28–35).",
        passageText: K6T3_PART5_PASSAGE,
        pageStart: 131,
        pageEnd: 131,
        questions: [
          {
            qNum: "Q28",
            pageNumber: 131,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "28. Dolphins are also (28) _____ of the cleverest animals and are just as clever as dogs.",
            options: [
              { label: "A", contentEn: "another" },
              { label: "B", contentEn: "one" },
              { label: "C", contentEn: "all" },
            ],
            answer: "B",
            explanationVi:
              "Cấu trúc 'one of the + tính từ so sánh nhất + danh từ số nhiều' (một trong những loài động vật thông minh nhất).",
            conceptSlugs: ["comparatives-superlatives"],
          },
          {
            qNum: "Q29",
            pageNumber: 131,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "29. (29) _____ is possible to teach them in the same way we teach monkeys and dogs.",
            options: [
              { label: "A", contentEn: "There" },
              { label: "B", contentEn: "It" },
              { label: "C", contentEn: "This" },
            ],
            answer: "B",
            explanationVi:
              "Chủ ngữ giả 'It is + adj + to V' (It is possible to teach them = Có thể dạy chúng).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q30",
            pageNumber: 131,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "30. Some people (30) _____ believe that dolphins have a special way...",
            options: [
              { label: "A", contentEn: "quite" },
              { label: "B", contentEn: "even" },
              { label: "C", contentEn: "yet" },
            ],
            answer: "B",
            explanationVi:
              "'even believe' = thậm chí còn tin rằng. 'quite' đi với tính từ/trạng từ, 'yet' dùng trong câu phủ định hoặc nghi vấn.",
            conceptSlugs: ["vocabulary-collocations-a2"],
          },
          {
            qNum: "Q31",
            pageNumber: 131,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "31. ...dolphins have a special way of (31) _____ to each other.",
            options: [
              { label: "A", contentEn: "talking" },
              { label: "B", contentEn: "talk" },
              { label: "C", contentEn: "talked" },
            ],
            answer: "A",
            explanationVi:
              "Sau giới từ 'of' phải dùng động từ đuôi -ing (V-ing): 'a special way of talking to each other'.",
            conceptSlugs: ["prepositions-time-place"],
          },
          {
            qNum: "Q32",
            pageNumber: 131,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "32. (32) _____ many other sea animals and fish, dolphins are in danger.",
            options: [
              { label: "A", contentEn: "As" },
              { label: "B", contentEn: "For" },
              { label: "C", contentEn: "Like" },
            ],
            answer: "C",
            explanationVi:
              "'Like + danh từ' = Giống như nhiều loài động vật biển và cá khác, cá heo đang gặp nguy hiểm.",
            conceptSlugs: ["prepositions-time-place"],
          },
          {
            qNum: "Q33",
            pageNumber: 131,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "33. Many dolphins are caught (33) _____ mistake in fishing nets...",
            options: [
              { label: "A", contentEn: "with" },
              { label: "B", contentEn: "by" },
              { label: "C", contentEn: "from" },
            ],
            answer: "B",
            explanationVi:
              "Cụm giới từ cố định 'by mistake' = vô tình, do nhầm lẫn.",
            conceptSlugs: ["prepositions-time-place"],
          },
          {
            qNum: "Q34",
            pageNumber: 131,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "34. ...but a (34) _____ greater problem is that thousands of dolphins...",
            options: [
              { label: "A", contentEn: "more" },
              { label: "B", contentEn: "much" },
              { label: "C", contentEn: "most" },
            ],
            answer: "B",
            explanationVi:
              "Trước tính từ so sánh hơn ('greater'), dùng 'much' để nhấn mạnh mức độ ('a much greater problem' = một vấn đề lớn hơn nhiều). Không dùng 'more greater'.",
            conceptSlugs: ["comparatives-superlatives"],
          },
          {
            qNum: "Q35",
            pageNumber: 131,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "35. ...thousands of dolphins (35) _____ dying because the sea is no longer clean enough.",
            options: [
              { label: "A", contentEn: "were" },
              { label: "B", contentEn: "is" },
              { label: "C", contentEn: "are" },
            ],
            answer: "C",
            explanationVi:
              "Chủ ngữ số nhiều 'thousands of dolphins' + vế sau ở hiện tại ('is no longer clean') → dùng thì hiện tại tiếp diễn 'are dying'.",
            conceptSlugs: ["present-simple-continuous"],
          },
        ],
      },
      {
        partNumber: 7,
        skill: "WRITING",
        title: "Part 7 — Open Cloze: Sara Lewis (Questions 41–50)",
        instructionsEn:
          "Complete this message left on the Internet by Sara Lewis. Write ONE word for each space.",
        instructionsVi:
          "Điền ĐÚNG 1 TỪ tiếng Anh vào mỗi chỗ trống (41–50) để hoàn thành lời nhắn của Sara Lewis.",
        passageText: K6T3_PART7_PASSAGE,
        pageStart: 172,
        pageEnd: 172,
        questions: [
          {
            qNum: "Q41",
            pageNumber: 172,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "41. I live in the centre (41) _____ Toronto, Canada.",
            answer: "of",
            explanationVi:
              "Cụm giới từ chỉ vị trí: 'in the centre of + địa điểm' (ở trung tâm thành phố Toronto).",
            conceptSlugs: ["prepositions-time-place"],
          },
          {
            qNum: "Q42",
            pageNumber: 172,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "42. When I grow up, I want to (42) _____ an actress.",
            answer: "be",
            acceptedVariants: ["become"],
            explanationVi:
              "Cấu trúc 'want to be / become + nghề nghiệp' (muốn trở thành một nữ diễn viên).",
            conceptSlugs: ["vocabulary-collocations-a2"],
          },
          {
            qNum: "Q43",
            pageNumber: 172,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn:
              "43. My father (43) _____ not think this is a good idea!",
            answer: "does",
            explanationVi:
              "Câu phủ định thì hiện tại đơn với chủ ngữ số ít 'My father' → dùng trợ động từ 'does' ('does not think').",
            conceptSlugs: ["present-simple-continuous"],
          },
          {
            qNum: "Q44",
            pageNumber: 172,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn:
              "44. He is a doctor and he wants (44) _____ to study medicine at university.",
            answer: "me",
            explanationVi:
              "Cấu trúc 'want + tân ngữ + to V': bố tôi muốn TÔI ('me') học y ở đại học.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q45",
            pageNumber: 172,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn:
              "45. I have science lessons at school and (45) _____ are very boring.",
            answer: "they",
            explanationVi:
              "Đại từ chủ ngữ số nhiều 'they' thay cho 'science lessons' (những tiết học khoa học).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q46",
            pageNumber: 172,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn:
              "46. I (46) _____ like to travel all around the world.",
            answer: "would",
            acceptedVariants: ["'d"],
            explanationVi:
              "Cấu trúc 'would like to V' diễn đạt mong muốn lịch sự/ước mơ ('I would like to travel').",
            conceptSlugs: ["modal-verbs-a2"],
          },
          {
            qNum: "Q47",
            pageNumber: 172,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "47. I (47) _____ only been to Europe once.",
            answer: "have",
            acceptedVariants: ["'ve"],
            explanationVi:
              "Thì hiện tại hoàn thành diễn tả trải nghiệm ('I have only been to Europe once' = Tôi mới chỉ đến châu Âu một lần).",
            conceptSlugs: ["present-simple-continuous"],
          },
          {
            qNum: "Q48",
            pageNumber: 172,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn:
              "48. We usually spend our holidays in Canada but (48) _____ year we may visit Australia.",
            answer: "next",
            acceptedVariants: ["this"],
            explanationVi:
              "'next year' = năm tới (đi với động từ khuyết thiếu chỉ tương lai 'may visit').",
            conceptSlugs: ["future-will-going-to"],
          },
          {
            qNum: "Q49",
            pageNumber: 172,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn:
              "49. Please (49) _____ an email to tell me (50) _____ your life.",
            answer: "send",
            acceptedVariants: ["write"],
            explanationVi:
              "'send an email' hoặc 'write an email' = gửi / viết một bức email.",
            conceptSlugs: ["vocabulary-collocations-a2"],
          },
          {
            qNum: "Q50",
            pageNumber: 172,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn:
              "50. Please send an email to tell me (50) _____ your life.",
            answer: "about",
            explanationVi:
              "Cụm 'tell someone about something' = kể cho ai nghe về điều gì.",
            conceptSlugs: ["prepositions-time-place"],
          },
        ],
      },
      {
        partNumber: 8,
        skill: "WRITING",
        title: "Part 8 — Information Transfer: Library Form (Questions 51–55)",
        instructionsEn:
          "Read the note from a student who wants a book from a library. Fill in the information on the Reservation Form.",
        instructionsVi:
          "Đọc thư của Mary Jones gửi thư viện và điền thông tin chính xác vào phiếu đặt sách (51–55).",
        passageText: K6T3_PART8_PASSAGE,
        pageStart: 173,
        pageEnd: 173,
        questions: [
          {
            qNum: "Q51",
            pageNumber: 173,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "51. Name of writer: _____",
            answer: "S J Renshaw",
            acceptedVariants: ["S. J. Renshaw", "S.J. Renshaw", "Renshaw"],
            explanationVi:
              "Trong thư ghi rõ: 'It's by S J Renshaw.' (Chú ý viết đúng chính tả R-e-n-s-h-a-w, không nhầm với tên giáo viên Robin Gibson).",
            conceptSlugs: ["information-transfer-forms"],
          },
          {
            qNum: "Q52",
            pageNumber: 173,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "52. When do you want the book?: _____",
            answer: "10th April",
            acceptedVariants: ["10 April", "April 10", "April 10th"],
            explanationVi:
              "Mary sẽ về nhà vào ngày 9 tháng 4 ('on 9th April') và muốn lấy sách vào ngày hôm sau ('the next day') → ngày 10 tháng 4 (10th April).",
            conceptSlugs: ["information-transfer-forms"],
          },
          {
            qNum: "Q53",
            pageNumber: 173,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "53. For how long?: _____",
            answer: "one week",
            acceptedVariants: ["1 week", "a week", "7 days"],
            explanationVi:
              "Trong thư ghi: 'and keep it for one week' → mượn trong 1 tuần (one week).",
            conceptSlugs: ["information-transfer-forms"],
          },
          {
            qNum: "Q54",
            pageNumber: 173,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "54. Student's name: _____",
            answer: "Mary Jones",
            explanationVi:
              "Người ký tên cuối thư là 'Mary Jones'.",
            conceptSlugs: ["information-transfer-forms"],
          },
          {
            qNum: "Q55",
            pageNumber: 173,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "55. Student's address: _____",
            answer: "22 King's Road, Weston",
            acceptedVariants: [
              "22 Kings Road, Weston",
              "22 King's Road",
              "22 Kings Road",
            ],
            explanationVi:
              "Địa chỉ nhà của Mary là '22 King's Road, Weston' (Rose Cottage, Northfleet chỉ là nơi cô ấy đang đi nghỉ mát).",
            conceptSlugs: ["information-transfer-forms"],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // KET 6 — TEST 4
  // =========================================================================
  {
    title: "KET 6 — Test 4 (Reading & Writing)",
    description:
      "Bộ đề hoàn chỉnh Cambridge KET 6 Test 4 gồm 35 câu hỏi chuẩn hóa (Part 1, 2, 3, 4, 5, 8) kèm đáp án chuẩn, giải thích chi tiết tiếng Việt và ảnh trang PDF gốc.",
    timeLimitMinutes: 70,
    orderIndex: 20,
    parts: [
      {
        partNumber: 1,
        skill: "READING",
        title: "Part 1 — Notices & Signs (Questions 1–5)",
        instructionsEn: "Which notice (A–H) says this (1–5)?",
        instructionsVi:
          "Đọc 5 câu mô tả (1–5) và chọn biển báo (A–H) có ý nghĩa tương ứng.",
        passageText:
          "NOTICES (A–H):\n" +
          NOTICE_K6_T4.map((n) => `${n.label}. ${n.contentEn}`).join("\n"),
        pageStart: 20,
        pageEnd: 20,
        questions: [
          {
            qNum: "Q1",
            pageNumber: 20,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "1. If you want to do something special for your child's birthday, call this number.",
            options: NOTICE_K6_T4,
            answer: "F",
            explanationVi:
              "Biển F ghi 'Star Restaurant — Children's Party Room — Bookings 791053' (Phòng tiệc cho trẻ em — Đặt chỗ gọi 791053).",
            conceptSlugs: ["notices-signs-comprehension"],
          },
          {
            qNum: "Q2",
            pageNumber: 20,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "2. This company can take you to catch your plane at any time.",
            options: NOTICE_K6_T4,
            answer: "H",
            explanationVi:
              "Biển H ghi 'JENNI'S AIRPORT TAXIS — 24 hours / 7 days a week' (Taxi sân bay hoạt động 24/7) → Đưa bạn ra bắt máy bay bất kỳ lúc nào.",
            conceptSlugs: ["notices-signs-comprehension"],
          },
          {
            qNum: "Q3",
            pageNumber: 20,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "3. If you need to buy something to wear, this may be the cheapest place to look.",
            options: NOTICE_K6_T4,
            answer: "E",
            explanationVi:
              "Biển E ghi 'HARRISONS DEPARTMENT STORE — NEW SEASON'S JACKETS – LOWEST PRICES IN TOWN' (Áo khoác mùa mới — Giá thấp nhất thành phố).",
            conceptSlugs: ["notices-signs-comprehension", "comparatives-superlatives"],
          },
          {
            qNum: "Q4",
            pageNumber: 20,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "4. This restaurant always has special meals for children.",
            options: NOTICE_K6_T4,
            answer: "D",
            explanationVi:
              "Biển D ghi 'Ask your waiter for our under-12s' menu' (Hỏi nhân viên phục vụ để lấy thực đơn cho trẻ dưới 12 tuổi).",
            conceptSlugs: ["notices-signs-comprehension"],
          },
          {
            qNum: "Q5",
            pageNumber: 20,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "5. If you need to know about the traffic, you can call this number.",
            options: NOTICE_K6_T4,
            answer: "B",
            explanationVi:
              "Biển B ghi 'Telephone: 2222 for motorway news' (Gọi 2222 để nghe tin tức đường cao tốc/giao thông).",
            conceptSlugs: ["notices-signs-comprehension"],
          },
        ],
      },
      {
        partNumber: 2,
        skill: "READING",
        title: "Part 2 — Sentence Vocabulary (Questions 6–10)",
        instructionsEn:
          "Read the sentences about a birthday present. Choose the best word (A, B or C) for each space.",
        instructionsVi:
          "Đọc 5 câu về chuyện mua quà sinh nhật của Michael và chọn từ phù hợp nhất (A, B hoặc C).",
        pageStart: 40,
        pageEnd: 40,
        questions: [
          {
            qNum: "Q6",
            pageNumber: 40,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "6. Michael didn't _____ what kind of present to get his sister.",
            options: [
              { label: "A", contentEn: "think" },
              { label: "B", contentEn: "know" },
              { label: "C", contentEn: "understand" },
            ],
            answer: "B",
            explanationVi:
              "Cấu trúc 'didn't know what + to V' = không biết nên mua loại quà nào cho chị/em gái.",
            conceptSlugs: ["vocabulary-collocations-a2"],
          },
          {
            qNum: "Q7",
            pageNumber: 40,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "7. His sister liked _____ photographs but she already had a camera.",
            options: [
              { label: "A", contentEn: "making" },
              { label: "B", contentEn: "putting" },
              { label: "C", contentEn: "taking" },
            ],
            answer: "C",
            explanationVi:
              "Cụm cố định (collocation): 'take photographs / take photos' = chụp ảnh. Không dùng 'make' hay 'put'.",
            conceptSlugs: ["vocabulary-collocations-a2"],
          },
          {
            qNum: "Q8",
            pageNumber: 40,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "8. He wanted to get her a TV but that meant spending too much _____.",
            options: [
              { label: "A", contentEn: "money" },
              { label: "B", contentEn: "price" },
              { label: "C", contentEn: "cost" },
            ],
            answer: "A",
            explanationVi:
              "Cụm cố định 'spend money' (tiêu tiền). Không nói 'spend price' hay 'spend cost'.",
            conceptSlugs: ["vocabulary-collocations-a2"],
          },
          {
            qNum: "Q9",
            pageNumber: 40,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "9. He asked a friend to help because the problem was making him _____.",
            options: [
              { label: "A", contentEn: "afraid" },
              { label: "B", contentEn: "unhappy" },
              { label: "C", contentEn: "difficult" },
            ],
            answer: "B",
            explanationVi:
              "'making him unhappy' = khiến anh ấy cảm thấy buồn/khó chịu (vì không chọn được quà). 'afraid' (sợ hãi) và 'difficult' (khó khăn) không hợp nghĩa.",
            conceptSlugs: ["vocabulary-collocations-a2"],
          },
          {
            qNum: "Q10",
            pageNumber: 40,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "10. Michael's sister told him it didn't _____ what present he gave her.",
            options: [
              { label: "A", contentEn: "prefer" },
              { label: "B", contentEn: "mind" },
              { label: "C", contentEn: "matter" },
            ],
            answer: "C",
            explanationVi:
              "Cấu trúc 'It doesn't matter / It didn't matter + wh-clause' = Không quan trọng anh tặng quà gì. ('mind' phải dùng với chủ ngữ chỉ người: 'she didn't mind').",
            conceptSlugs: ["vocabulary-collocations-a2"],
          },
        ],
      },
      {
        partNumber: 3,
        skill: "READING",
        title: "Part 3 — Conversations (Questions 11–15)",
        instructionsEn:
          "Complete the five conversations. Mark A, B or C on your answer sheet.",
        instructionsVi:
          "Chọn câu đáp lại tự nhiên và phù hợp nhất (A, B hoặc C) cho mỗi đoạn hội thoại ngắn.",
        pageStart: 60,
        pageEnd: 60,
        questions: [
          {
            qNum: "Q11",
            pageNumber: 60,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "11. Are you going to get up soon?",
            options: [
              { label: "A", contentEn: "In a minute." },
              { label: "B", contentEn: "Not long." },
              { label: "C", contentEn: "For ever." },
            ],
            answer: "A",
            explanationVi:
              "Hỏi 'Bạn sắp thức dậy chưa?' → Đáp 'In a minute.' (Một phút nữa thôi / Lát nữa ngay đây).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q12",
            pageNumber: 60,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "12. My aunt is going to stay with me.",
            options: [
              { label: "A", contentEn: "How do you do?" },
              { label: "B", contentEn: "How long for?" },
              { label: "C", contentEn: "How was it?" },
            ],
            answer: "B",
            explanationVi:
              "'Cô/dì tôi sắp đến ở cùng tôi.' → Hỏi tiếp tự nhiên là 'How long for?' (Ở trong bao lâu vậy?). 'How was it?' dùng cho chuyện đã qua.",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q13",
            pageNumber: 60,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "13. Did you understand what she was saying?",
            options: [
              { label: "A", contentEn: "It's not enough." },
              { label: "B", contentEn: "I'm sure she wasn't." },
              { label: "C", contentEn: "Not really." },
            ],
            answer: "C",
            explanationVi:
              "Hỏi 'Bạn có hiểu cô ấy đang nói gì không?' → Đáp 'Not really.' (Không hẳn / Không hiểu lắm).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q14",
            pageNumber: 60,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "14. Nice to meet you, Suzanna.",
            options: [
              { label: "A", contentEn: "Yes, and you." },
              { label: "B", contentEn: "Yes, I have." },
              { label: "C", contentEn: "I think so." },
            ],
            answer: "A",
            explanationVi:
              "Lời chào 'Rất vui được gặp bạn, Suzanna.' → Đáp lịch sự 'Yes, and you.' (Vâng, tôi cũng rất vui được gặp bạn).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q15",
            pageNumber: 60,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "15. Are you free this Tuesday?",
            options: [
              { label: "A", contentEn: "I can be, if it's important." },
              { label: "B", contentEn: "Sorry I'm late." },
              { label: "C", contentEn: "Not very often." },
            ],
            answer: "A",
            explanationVi:
              "Hỏi 'Thứ Ba này bạn có rảnh không?' → Đáp 'I can be, if it's important.' (Tôi có thể sắp xếp rảnh được, nếu việc đó quan trọng).",
            conceptSlugs: ["everyday-conversations"],
          },
        ],
      },
      {
        partNumber: 4,
        skill: "READING",
        title: "Part 4 — Reading Comprehension: The missing cups (Questions 21–27)",
        instructionsEn:
          "Read the article about some beautiful old cups. Are sentences 21–27 'Right' (A) or 'Wrong' (B)? If there is not enough information, choose 'Doesn't say' (C).",
        instructionsVi:
          "Đọc câu chuyện về bộ tách bị thất lạc và chọn Đúng (A), Sai (B) hoặc Không có thông tin (C).",
        passageText: K6T4_PART4_PASSAGE,
        pageStart: 99,
        pageEnd: 100,
        questions: [
          {
            qNum: "Q21",
            pageNumber: 100,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn:
              "21. The writer's grandmother asked an artist to paint the cups, plates and bowls for her.",
            options: [
              { label: "A", contentEn: "Right" },
              { label: "B", contentEn: "Wrong" },
              { label: "C", contentEn: "Doesn't say" },
            ],
            answer: "B",
            explanationVi:
              "Sai (Wrong). Bài viết nêu rõ: 'my grandmother, a clever artist, painted them herself' (chính bà của tác giả là họa sĩ và tự tay vẽ chúng).",
            conceptSlugs: ["reading-right-wrong-doesnt-say"],
          },
          {
            qNum: "Q22",
            pageNumber: 100,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn:
              "22. Some of the plates and bowls were broken when they arrived.",
            options: [
              { label: "A", contentEn: "Right" },
              { label: "B", contentEn: "Wrong" },
              { label: "C", contentEn: "Doesn't say" },
            ],
            answer: "B",
            explanationVi:
              "Sai (Wrong). Bài viết ghi: 'the plates and bowls arrived safely' (đĩa và bát đều đến nơi an toàn, không bị vỡ).",
            conceptSlugs: ["reading-right-wrong-doesnt-say"],
          },
          {
            qNum: "Q23",
            pageNumber: 100,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn:
              "23. The family forgot all about the grandmother's cups.",
            options: [
              { label: "A", contentEn: "Right" },
              { label: "B", contentEn: "Wrong" },
              { label: "C", contentEn: "Doesn't say" },
            ],
            answer: "B",
            explanationVi:
              "Sai (Wrong). Bài viết ghi: 'We remembered those cups and were sad that we did not have them any more.' (Gia đình vẫn luôn nhớ về những chiếc tách đó).",
            conceptSlugs: ["reading-right-wrong-doesnt-say"],
          },
          {
            qNum: "Q24",
            pageNumber: 100,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn:
              "24. The writer moved back to California because she wanted to study there.",
            options: [
              { label: "A", contentEn: "Right" },
              { label: "B", contentEn: "Wrong" },
              { label: "C", contentEn: "Doesn't say" },
            ],
            answer: "A",
            explanationVi:
              "Đúng (Right). Lúc nhỏ gia đình chuyển từ California đến Illinois, và 'Ten years later, I decided to go to university in California' (10 năm sau, cô quay lại California để học đại học).",
            conceptSlugs: ["reading-right-wrong-doesnt-say"],
          },
          {
            qNum: "Q25",
            pageNumber: 100,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn:
              "25. The writer went to the market alone in her first summer in California.",
            options: [
              { label: "A", contentEn: "Right" },
              { label: "B", contentEn: "Wrong" },
              { label: "C", contentEn: "Doesn't say" },
            ],
            answer: "B",
            explanationVi:
              "Sai (Wrong). Cô đi cùng một người bạn: 'a friend asked me to spend the day at an antique market with her ... we had a great day there'.",
            conceptSlugs: ["reading-right-wrong-doesnt-say"],
          },
          {
            qNum: "Q26",
            pageNumber: 100,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn:
              "26. The writer enjoyed looking at things for sale at the market.",
            options: [
              { label: "A", contentEn: "Right" },
              { label: "B", contentEn: "Wrong" },
              { label: "C", contentEn: "Doesn't say" },
            ],
            answer: "A",
            explanationVi:
              "Đúng (Right). Bài viết ghi: 'we had a great day there looking around. There were many old and interesting things for sale.'",
            conceptSlugs: ["reading-right-wrong-doesnt-say"],
          },
          {
            qNum: "Q27",
            pageNumber: 100,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn:
              "27. The writer paid a lot of money to buy the cups at the market.",
            options: [
              { label: "A", contentEn: "Right" },
              { label: "B", contentEn: "Wrong" },
              { label: "C", contentEn: "Doesn't say" },
            ],
            answer: "C",
            explanationVi:
              "Không có thông tin (Doesn't say). Bài viết kết thúc ở đoạn cô nhận ra bộ tách của bà mình, không hề nhắc đến giá tiền hay việc mua lại chúng.",
            conceptSlugs: ["reading-right-wrong-doesnt-say"],
          },
        ],
      },
      {
        partNumber: 5,
        skill: "READING",
        title: "Part 5 — Grammar Cloze: Ships (Questions 28–35)",
        instructionsEn:
          "Read the article about ships. Choose the best word (A, B or C) for each space.",
        instructionsVi:
          "Đọc bài viết về lịch sử tàu thủy và chọn từ ngữ pháp đúng nhất (A, B hoặc C) cho từng chỗ trống (28–35).",
        passageText: K6T4_PART5_PASSAGE,
        pageStart: 132,
        pageEnd: 132,
        questions: [
          {
            qNum: "Q28",
            pageNumber: 132,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "28. They used (28) _____ to travel on the River Nile, the longest river in Africa.",
            options: [
              { label: "A", contentEn: "their" },
              { label: "B", contentEn: "them" },
              { label: "C", contentEn: "this" },
            ],
            answer: "B",
            explanationVi:
              "Sau động từ 'used' cần đại từ tân ngữ số nhiều 'them' (thay cho 'ships' ở câu trước).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q29",
            pageNumber: 132,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "29. (29) _____ was important that they found new ways around the world.",
            options: [
              { label: "A", contentEn: "There" },
              { label: "B", contentEn: "Here" },
              { label: "C", contentEn: "It" },
            ],
            answer: "C",
            explanationVi:
              "Chủ ngữ giả 'It was + adj + that...' (Điều quan trọng là họ đã tìm ra những tuyến đường mới vòng quanh thế giới).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q30",
            pageNumber: 132,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "30. Life was hard for these sailors and on the journey (30) _____ died...",
            options: [
              { label: "A", contentEn: "many" },
              { label: "B", contentEn: "much" },
              { label: "C", contentEn: "more" },
            ],
            answer: "A",
            explanationVi:
              "'many' (nhiều người) thay cho danh từ đếm được số nhiều 'sailors'. 'much' chỉ dùng cho danh từ không đếm được.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q31",
            pageNumber: 132,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "31. ...because they often didn't have (31) _____ food.",
            options: [
              { label: "A", contentEn: "few" },
              { label: "B", contentEn: "enough" },
              { label: "C", contentEn: "little" },
            ],
            answer: "B",
            explanationVi:
              "'didn't have enough food' = không có đủ thức ăn. 'few' đi với danh từ đếm được số nhiều, 'didn't have little' sai nghĩa.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q32",
            pageNumber: 132,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "32. In the nineteenth century, ships called 'clippers' (32) _____ tea from China to Britain...",
            options: [
              { label: "A", contentEn: "carried" },
              { label: "B", contentEn: "carrying" },
              { label: "C", contentEn: "carry" },
            ],
            answer: "A",
            explanationVi:
              "Mốc thời gian quá khứ 'In the nineteenth century' (vào thế kỷ 19) → chia động từ ở thì quá khứ đơn 'carried'.",
            conceptSlugs: ["past-simple-tense"],
          },
          {
            qNum: "Q33",
            pageNumber: 132,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "33. In very strong winds, clippers could sail 650 kilometres (33) _____ day.",
            options: [
              { label: "A", contentEn: "the" },
              { label: "B", contentEn: "a" },
              { label: "C", contentEn: "one" },
            ],
            answer: "B",
            explanationVi:
              "Dùng mạo từ 'a' để diễn tả tốc độ/tần suất: '650 kilometres a day' = 650 km mỗi ngày.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q34",
            pageNumber: 132,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "34. (34) _____ of these are 400 metres long...",
            options: [
              { label: "A", contentEn: "None" },
              { label: "B", contentEn: "Every" },
              { label: "C", contentEn: "Some" },
            ],
            answer: "C",
            explanationVi:
              "'Some of these' = Một số chiếc trong số đó (dài 400 mét). 'Every' không đi trực tiếp với 'of', còn 'None' trái nghĩa với vế sau.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q35",
            pageNumber: 132,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn:
              "35. ...400 metres long (35) _____ the sailors have to use bicycles to travel round the ship!",
            options: [
              { label: "A", contentEn: "so" },
              { label: "B", contentEn: "because" },
              { label: "C", contentEn: "when" },
            ],
            answer: "A",
            explanationVi:
              "Liên từ 'so' (vì vậy, nên) chỉ kết quả: tàu dài tới 400 mét NÊN thủy thủ phải dùng xe đạp để đi lại quanh tàu.",
            conceptSlugs: ["conjunctions-connectors"],
          },
        ],
      },
      {
        partNumber: 8,
        skill: "WRITING",
        title: "Part 8 — Information Transfer: Course Booking Form (Questions 51–55)",
        instructionsEn:
          "Read the information about language courses and the e-mail message. Fill in the information on the Course Booking Form.",
        instructionsVi:
          "Đọc lịch học ngoại ngữ và email của Cheryl Harvey để điền vào phiếu đăng ký khóa học (51–55).",
        passageText: K6T4_PART8_PASSAGE,
        pageStart: 174,
        pageEnd: 174,
        questions: [
          {
            qNum: "Q51",
            pageNumber: 174,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "51. Nationality: _____",
            answer: "Australian",
            explanationVi:
              "Cheryl viết 'I come from Australia' → Quốc tịch (Nationality) là 'Australian' (chú ý điền tính từ chỉ quốc tịch, không điền tên nước Australia).",
            conceptSlugs: ["information-transfer-forms"],
          },
          {
            qNum: "Q52",
            pageNumber: 174,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "52. Occupation: _____",
            answer: "teacher",
            acceptedVariants: ["French teacher", "a teacher"],
            explanationVi:
              "Cheryl viết 'I teach French to businessmen' → Nghề nghiệp (Occupation) là giáo viên ('teacher' hoặc 'French teacher').",
            conceptSlugs: ["information-transfer-forms"],
          },
          {
            qNum: "Q53",
            pageNumber: 174,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "53. Name of course: _____",
            answer: "Portuguese",
            explanationVi:
              "Cô ấy muốn bắt đầu học tiếng Bồ Đào Nha ('I want to start learning Portuguese').",
            conceptSlugs: ["information-transfer-forms"],
          },
          {
            qNum: "Q54",
            pageNumber: 174,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "54. Day: _____",
            answer: "Tuesday",
            acceptedVariants: ["Tuesday afternoon", "Tuesdays"],
            explanationVi:
              "Theo bảng lịch học: 'Portuguese: Tuesday afternoon' → Ngày học là Thứ Ba ('Tuesday' hoặc 'Tuesday afternoon').",
            conceptSlugs: ["information-transfer-forms"],
          },
          {
            qNum: "Q55",
            pageNumber: 174,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "55. Starting time: _____",
            answer: "2.30 p.m.",
            acceptedVariants: [
              "2.30 pm",
              "2:30 p.m.",
              "2:30 pm",
              "2.30",
              "14:30",
              "14.30",
            ],
            explanationVi:
              "Lớp tiếng Bồ Đào Nha học buổi chiều ('Tuesday afternoon') và 'Afternoon Classes: 2.30–4.30 p.m.' → Giờ bắt đầu là 2.30 p.m.",
            conceptSlugs: ["information-transfer-forms"],
          },
        ],
      },
    ],
  },
];

async function main() {
  const sourceDoc = await prisma.sourceDocument.findFirst();
  if (!sourceDoc) {
    throw new Error("SourceDocument không tồn tại. Hãy chạy seed gốc trước.");
  }

  const allPages = await prisma.pdfPage.findMany({
    where: { documentId: sourceDoc.id },
    select: { id: true, pageNumber: true },
  });
  const pageIdByNum = new Map(allPages.map((p) => [p.pageNumber, p.id]));

  const allConcepts = await prisma.learningConcept.findMany({
    select: { id: true, slug: true },
  });
  const conceptIdBySlug = new Map(allConcepts.map((c) => [c.slug, c.id]));

  let addedExams = 0;
  let addedQuestions = 0;

  for (const testSpec of TESTS) {
    const existing = await prisma.exam.findFirst({
      where: { title: testSpec.title },
    });
    if (existing) {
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
    console.error("Seed KET 6 T3-T4 error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
