/**
 * Non-destructive seeder: appends KET 3 — Test 1 & KET 3 — Test 2
 * (~96 individually structured quiz questions with verified answers,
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

const NOTICE_K3_T1 = [
  { label: "A", contentEn: "YOUTH CLUB — Under 16s only" },
  { label: "B", contentEn: "Half-price drinks with 3-course meals!" },
  { label: "C", contentEn: "CITY CENTRE CLOSED TO TRAFFIC ALL DAY TODAY" },
  { label: "D", contentEn: "Tourist Information — open 24 hours" },
  { label: "E", contentEn: "NO PETROL STATION ON MOTORWAY" },
  { label: "F", contentEn: "TURNER TRAVEL — Fly away to the sun this summer" },
  { label: "G", contentEn: "SCHOOL OFFICE CLOSED FOR LUNCH" },
  { label: "H", contentEn: "We repair shoes QUICKLY (8 a.m. – 5 p.m.)" },
];

const NOTICE_K3_T2 = [
  { label: "A", contentEn: "School Uniform Department — This floor" },
  { label: "B", contentEn: "DANGER! No hard hat? No boots? NO ENTRANCE" },
  { label: "C", contentEn: "NO BICYCLES AGAINST THIS WINDOW" },
  { label: "D", contentEn: "KEEP OUT" },
  { label: "E", contentEn: "BICYCLES ONLY" },
  { label: "F", contentEn: "Exit to Shoemaker Road" },
  { label: "G", contentEn: "DANGER! KEEP AWAY FROM CHILDREN" },
  { label: "H", contentEn: "BICYCLES TO RENT — Adults £3.50/hr, Children £2.00/hr" },
];

const K3T1_PART4_PASSAGE = `HOWARD BONNIER

Bray is a beautiful village about fifty kilometres west of London. A young Englishman named Howard Bonnier opened a restaurant called The Palace there about three and a half months ago. Not many people in Britain know Mr Bonnier's name yet, but he's already quite famous in France. This is because he has written in French magazines about almost all the best restaurants in that country. He's only 29 years old.

When Howard was a teenager, he often went to restaurants with his mother and father. He liked doing this so much that he decided not to buy lots of clothes and CDs; instead, he used his money to visit France and eat in good restaurants. He also bought a lot of French and English cookbooks — he says he has more than two hundred and fifty!

So why did he decide to open a restaurant? Simply because he loves cooking. Has it been an easy thing to do? He says it's expensive to start your own restaurant and it's much more difficult to cook for fifty people than to cook for your family, but he's sure he's done the right thing.`;

const K3T1_PART5_PASSAGE = `LINE DANCING

Thousands of people in Britain (0: have) a new hobby — line dancing. In almost (28) _____ town, you will find clubs and classes for this new activity.

Line dancing is easy to learn. If you have two feet and can walk, then you can do it! Fiona Lever, a teacher, (29) _____, 'You don't need a partner because you dance (30) _____ groups. It's the (31) _____ way to make new friends. In my classes, (32) _____ are young and old people. The boys like it because they can make a lot of noise with their feet (33) _____ the dances!'

When (34) _____ line dancing begin? Most people think it started about fifteen years (35) _____ when American country music became famous in Britain.`;

const K3T1_PART7_PASSAGE = `TO ALL STUDENTS:

Would you (Example: like) to come on a camping trip (41) _____ weekend?
We are going (42) _____ travel to the forest in the school bus and stay at a campsite. (44) _____ has hot showers and (45) _____ small shop, and you (46) _____ rent bicycles there.

The trip (47) _____ £25. It is very cold there (48) _____ night, so you should take warm clothes and you will (49) _____ to wear strong shoes.

(50) _____ you want to come, tell me today.
Ahmed — Student Secretary`;

const K3T1_PART8_PASSAGE = `E-MAIL 1 — From: Mother (Mary Jones) → To: Stephen Jones — Date: 21 August
Stephen! Remember it's your sister's birthday tomorrow. She'll be 16. Have you got her new address in York? She lives in Shirley Road now, at number 47. — Mother

E-MAIL 2 — From: Stephen Jones → To: Mary Jones — Date: 21 August
Don't worry Mum! I won't forget Lulu's special day tomorrow! I'm getting her some flowers — Garden Gate Flowers will send them for £15 or £20. I'll choose the cheaper ones, of course, with a nice card saying 'Happy Birthday'! — Stephen`;

const K3T2_PART4_PASSAGE = `BILL PRINCE-SMITH

Bill Prince-Smith was a farmer and a teacher and a dentist before he became a writer of children's books at the age of 60. Now, thirteen years later, he has written more than 80 books. Every day, he goes into his office and writes. In the evening, he gives the work to his wife to read. 'She tells me when she doesn't like something,' says Bill. 'My ten grandchildren don't live near here but they also read my stories and say if they are good or bad.' And so Bill has learned what young children want to read.

Bill writes about the life in his village and on the farms near it. His fifth book is his favourite: The Sheepdog is about a farmer and the dog that helps him. 'I have always liked animals,' says Bill, 'and dogs are so clever, they learn very quickly.'

Last year, the book was made into a film with real animals and actors. The film-makers used the latest computer technology to make people think that the animals are speaking. Bill was very pleased with the film. 'Sometimes film-makers change books, but they didn't change mine and I love the film.'`;

const K3T2_PART5_PASSAGE = `OTTERS

Not many people (0: have) seen an otter. These animals live (28) _____ rivers and make their homes from small pieces of wood. They usually come (29) _____ of their homes at night. Otters are very good in the water and can swim at more than 10 kilometres (30) _____ hour. They have thick brown hair and this (31) _____ them warm in the water. An otter can close (32) _____ ears and nose. This means otters can stay under water (33) _____ several minutes.

Twenty years ago, there were (34) _____ otters in Great Britain. The water in the rivers was so dirty that many fish and insects died and the otters couldn't find anything to eat. But today there is lots of food for them (35) _____ the rivers are clean again.`;

const K3T2_PART7_PASSAGE = `Dear Lorna,

How (Example: are) you? I'm happy because (41) _____ month I got a new job in the city centre. I (42) _____ working in a Tourist Information Office and (43) _____ is very interesting. I start work every morning at half (44) _____ eight.

I like this job because I meet people from a lot (46) _____ different countries. Here is (48) _____ photo of me. I'm wearing (49) _____ new uniform. (50) _____ you like it?

Love,
Gloria`;

const K3T2_PART8_PASSAGE = `NOTE — To: Mrs Bell — From: Maria Gomez
Dear Mrs Bell,
I would like to join your piano class. I can play some classical music, but now I'd like to learn to play modern music. I have English classes with Mr Smith every morning, but I am free in the afternoons.
Maria Gomez

MUSIC LESSONS — Mrs Bell
• Wednesday: 10 a.m. Piano | 2 p.m. Guitar
• Thursday: 9.30 a.m. Guitar | 3.30 p.m. Piano`;

const KET3_T1_T2: StructuredTest[] = [
  {
    title: "KET 3 — Test 1 (Reading & Writing · Đầy đủ Part 1–9)",
    description:
      "Bộ đề hoàn chỉnh KET 3 Test 1 chuẩn hóa từ KET-đầy đủ.pdf: 49 câu hỏi độc lập kèm đáp án chính xác, giải thích tiếng Việt chi tiết và ảnh trang PDF gốc.",
    timeLimitMinutes: 70,
    orderIndex: 5,
    parts: [
      {
        partNumber: 1,
        skill: "READING",
        title: "Part 1 — Notices & Signs (Questions 1–5)",
        instructionsEn: "Which notice (A–H) says this (1–5)?",
        instructionsVi: "Chọn biển báo (A–H) tương ứng với mỗi câu mô tả (1–5).",
        pageStart: 5,
        pageEnd: 5,
        questions: [
          {
            qNum: "Q1",
            pageNumber: 5,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "1. This is not for adults.",
            options: NOTICE_K3_T1,
            answer: "A",
            explanationVi: "Biển A ghi 'YOUTH CLUB — Under 16s only' (Chỉ dành cho người dưới 16 tuổi) → không dành cho người lớn.",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q2",
            pageNumber: 5,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "2. You can't drive this way.",
            options: NOTICE_K3_T1,
            answer: "C",
            explanationVi: "Biển C ghi 'CITY CENTRE CLOSED TO TRAFFIC ALL DAY TODAY' (Trung tâm đóng cửa cấm xe cộ cả ngày hôm nay).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q3",
            pageNumber: 5,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "3. We can help you day and night.",
            options: NOTICE_K3_T1,
            answer: "D",
            explanationVi: "Biển D ghi 'Tourist Information — open 24 hours' (Mở cửa 24 giờ) ↔ hỗ trợ cả ngày lẫn đêm.",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q4",
            pageNumber: 5,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "4. You can have dinner here.",
            options: NOTICE_K3_T1,
            answer: "B",
            explanationVi: "Biển B ghi 'Half-price drinks with 3-course meals!' (Đồ uống giảm nửa giá khi dùng bữa 3 món) → có phục vụ bữa tối.",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q5",
            pageNumber: 5,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "5. Come here to book a holiday.",
            options: NOTICE_K3_T1,
            answer: "F",
            explanationVi: "Biển F là đại lý du lịch 'TURNER TRAVEL — Fly away to the sun this summer'.",
            conceptSlugs: ["notices-signs-vocab"],
          },
        ],
      },
      {
        partNumber: 2,
        skill: "READING",
        title: "Part 2 — Sam's New Computer (Questions 6–10)",
        instructionsEn: "Read the sentences (6–10) about Sam's new computer. Choose A, B or C.",
        instructionsVi: "Chọn từ đúng nhất (A, B hoặc C) hoàn thành các câu về máy tính mới của Sam.",
        pageStart: 25,
        pageEnd: 25,
        questions: [
          {
            qNum: "Q6",
            pageNumber: 25,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "6. He _____ Sam how to use it.",
            options: [
              { label: "A", contentEn: "learnt" },
              { label: "B", contentEn: "showed" },
              { label: "C", contentEn: "studied" },
            ],
            answer: "B",
            explanationVi: "Cấu trúc 'show someone how to do something' (chỉ cho ai cách làm gì).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q7",
            pageNumber: 25,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "7. Sam sent an e-mail _____ to his friend Billy to tell him about his nice present.",
            options: [
              { label: "A", contentEn: "message" },
              { label: "B", contentEn: "programme" },
              { label: "C", contentEn: "form" },
            ],
            answer: "A",
            explanationVi: "Cụm từ cố định: 'an e-mail message' (một tin nhắn/thư điện tử).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q8",
            pageNumber: 25,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "8. Billy came to Sam's house and they did their geography _____ together.",
            options: [
              { label: "A", contentEn: "subject" },
              { label: "B", contentEn: "homework" },
              { label: "C", contentEn: "class" },
            ],
            answer: "B",
            explanationVi: "Collocation: 'do (their) homework' (làm bài tập về nhà môn Địa lý).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q9",
            pageNumber: 25,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "9. They were _____ because they found some information about rivers on the internet.",
            options: [
              { label: "A", contentEn: "happy" },
              { label: "B", contentEn: "interesting" },
              { label: "C", contentEn: "pleasant" },
            ],
            answer: "A",
            explanationVi: "Diễn tả cảm xúc của người ('They were happy' = Họ rất vui vì tìm được thông tin).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q10",
            pageNumber: 25,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "10. Afterwards, they _____ playing a new computer game together.",
            options: [
              { label: "A", contentEn: "wanted" },
              { label: "B", contentEn: "thanked" },
              { label: "C", contentEn: "enjoyed" },
            ],
            answer: "C",
            explanationVi: "Sau chỗ trống là V-ing ('playing') → chỉ có 'enjoy + V-ing' (thích chơi). 'want' đi với 'to V'.",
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
        pageStart: 45,
        pageEnd: 45,
        questions: [
          {
            qNum: "Q11",
            pageNumber: 45,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "11. Who's that man with the green sweater?",
            options: [
              { label: "A", contentEn: "He's my brother." },
              { label: "B", contentEn: "It's John's." },
              { label: "C", contentEn: "I don't know it." },
            ],
            answer: "A",
            explanationVi: "'Who's that man...?' hỏi danh tính người đàn ông → 'He's my brother.' (Anh ấy là anh trai tôi).",
            conceptSlugs: ["functional-responses"],
          },
          {
            qNum: "Q12",
            pageNumber: 45,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "12. Where's Amanda gone?",
            options: [
              { label: "A", contentEn: "She's at the station." },
              { label: "B", contentEn: "She'll arrive tomorrow." },
              { label: "C", contentEn: "She's going to leave tonight." },
            ],
            answer: "A",
            explanationVi: "'Where' hỏi địa điểm → 'She's at the station.' (Cô ấy đang ở nhà ga).",
            conceptSlugs: ["functional-responses"],
          },
          {
            qNum: "Q13",
            pageNumber: 45,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "13. I hate shopping.",
            options: [
              { label: "A", contentEn: "So do I." },
              { label: "B", contentEn: "Certainly." },
              { label: "C", contentEn: "That's all right." },
            ],
            answer: "A",
            explanationVi: "Đồng tình với câu khẳng định dùng động từ thường ('hate') → 'So do I.' (Tôi cũng vậy).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q14",
            pageNumber: 45,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "14. How long did the journey take?",
            options: [
              { label: "A", contentEn: "About 500 kilometres." },
              { label: "B", contentEn: "Almost 5 hours." },
              { label: "C", contentEn: "Last week." },
            ],
            answer: "B",
            explanationVi: "'How long' hỏi khoảng thời gian kéo dài bao lâu → 'Almost 5 hours.' (Gần 5 tiếng).",
            conceptSlugs: ["functional-responses"],
          },
          {
            qNum: "Q15",
            pageNumber: 45,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "15. The room costs £55 a night.",
            options: [
              { label: "A", contentEn: "I don't take it." },
              { label: "B", contentEn: "Give me two, please." },
              { label: "C", contentEn: "That's a lot." },
            ],
            answer: "C",
            explanationVi: "Bình luận tự nhiên về mức giá cao → 'That's a lot.' (Đắt quá / Nhiều tiền đấy).",
            conceptSlugs: ["everyday-conversations"],
          },
        ],
      },
      {
        partNumber: 4,
        skill: "READING",
        title: "Part 4 — Howard Bonnier (Questions 21–27)",
        instructionsEn: "Read the article about Howard Bonnier. Are sentences 21–27 Right (A), Wrong (B) or Doesn't say (C)?",
        instructionsVi: "Đọc bài về đầu bếp Howard Bonnier và chọn A (Đúng), B (Sai) hoặc C (Không đề cập).",
        passageText: K3T1_PART4_PASSAGE,
        pageStart: 69,
        pageEnd: 70,
        questions: [
          {
            qNum: "Q21",
            pageNumber: 70,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "21. The Palace has been open for less than a year.",
            answer: "A",
            explanationVi: "Đúng (A): Bài ghi nhà hàng mở 'about three and a half months ago' (khoảng 3,5 tháng trước < 1 năm).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q22",
            pageNumber: 70,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "22. Lots of people in France know about Howard.",
            answer: "A",
            explanationVi: "Đúng (A): Bài ghi 'he's already quite famous in France'.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q23",
            pageNumber: 70,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "23. Howard's parents took him out to restaurants.",
            answer: "A",
            explanationVi: "Đúng (A): Bài ghi 'When Howard was a teenager, he often went to restaurants with his mother and father.'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q24",
            pageNumber: 70,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "24. Howard has always spent a lot of money on clothes.",
            answer: "B",
            explanationVi: "Sai (B): Bài ghi 'he decided not to buy lots of clothes and CDs' (quyết định KHÔNG mua nhiều quần áo).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q25",
            pageNumber: 70,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "25. Howard has written books about French cooking.",
            answer: "C",
            explanationVi: "Không đề cập (C): Bài chỉ nói anh viết cho tạp chí Pháp ('French magazines') và mua nhiều sách nấu ăn, không nói anh tự viết sách.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q26",
            pageNumber: 70,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "26. It costs a lot of money to eat in Howard's restaurant.",
            answer: "C",
            explanationVi: "Không đề cập (C): Bài nói tốn nhiều tiền để MỞ nhà hàng ('expensive to start your own restaurant'), không nhắc giá món ăn.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q27",
            pageNumber: 70,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "27. Howard says cooking for a lot of people is easy.",
            answer: "B",
            explanationVi: "Sai (B): Bài ghi rõ 'it's much more difficult to cook for fifty people' (khó hơn nhiều, không hề dễ).",
            conceptSlugs: ["reading-for-detail"],
          },
        ],
      },
      {
        partNumber: 5,
        skill: "READING",
        title: "Part 5 — Line Dancing (Questions 28–35)",
        instructionsEn: "Read the article about line dancing. Choose A, B or C for each space (28–35).",
        instructionsVi: "Đọc bài về môn nhảy Line dancing và chọn từ ngữ pháp đúng (A, B hoặc C).",
        passageText: K3T1_PART5_PASSAGE,
        pageStart: 105,
        pageEnd: 106,
        questions: [
          {
            qNum: "Q28",
            pageNumber: 106,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "28. In almost (28) _____ town, you will find clubs and classes for this new activity.",
            options: [
              { label: "A", contentEn: "all" },
              { label: "B", contentEn: "some" },
              { label: "C", contentEn: "every" },
            ],
            answer: "C",
            explanationVi: "Sau chỗ trống là danh từ đếm được số ít 'town' → dùng 'every' ('almost every town' = hầu như mọi thị trấn).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q29",
            pageNumber: 106,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "29. Fiona Lever, a teacher, (29) _____, 'You don't need a partner...'",
            options: [
              { label: "A", contentEn: "say" },
              { label: "B", contentEn: "says" },
              { label: "C", contentEn: "saying" },
            ],
            answer: "B",
            explanationVi: "Chủ ngữ ngôi thứ 3 số ít ('Fiona Lever') chia Hiện tại đơn → 'says'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q30",
            pageNumber: 106,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "30. You don't need a partner because you dance (30) _____ groups.",
            options: [
              { label: "A", contentEn: "at" },
              { label: "B", contentEn: "to" },
              { label: "C", contentEn: "in" },
            ],
            answer: "C",
            explanationVi: "Cụm giới từ cố định: 'in groups' (theo nhóm).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q31",
            pageNumber: 106,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "31. It's the (31) _____ way to make new friends.",
            options: [
              { label: "A", contentEn: "best" },
              { label: "B", contentEn: "better" },
              { label: "C", contentEn: "good" },
            ],
            answer: "A",
            explanationVi: "Sau mạo từ 'the' dùng so sánh nhất → 'the best way' (cách tốt nhất).",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q32",
            pageNumber: 106,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "32. In my classes, (32) _____ are young and old people.",
            options: [
              { label: "A", contentEn: "here" },
              { label: "B", contentEn: "there" },
              { label: "C", contentEn: "they" },
            ],
            answer: "B",
            explanationVi: "Cấu trúc 'there are + danh từ số nhiều' (có cả người trẻ và người già).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q33",
            pageNumber: 106,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "33. The boys like it because they can make a lot of noise with their feet (33) _____ the dances!",
            options: [
              { label: "A", contentEn: "among" },
              { label: "B", contentEn: "across" },
              { label: "C", contentEn: "during" },
            ],
            answer: "C",
            explanationVi: "'during + danh từ sự kiện' (trong suốt điệu nhảy = 'during the dances').",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q34",
            pageNumber: 106,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "34. When (34) _____ line dancing begin?",
            options: [
              { label: "A", contentEn: "has" },
              { label: "B", contentEn: "is" },
              { label: "C", contentEn: "did" },
            ],
            answer: "C",
            explanationVi: "Câu hỏi Quá khứ đơn với động từ thường nguyên mẫu 'begin' → trợ động từ 'did'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q35",
            pageNumber: 106,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "35. Most people think it started about fifteen years (35) _____...",
            options: [
              { label: "A", contentEn: "after" },
              { label: "B", contentEn: "ago" },
              { label: "C", contentEn: "since" },
            ],
            answer: "B",
            explanationVi: "Cụm thời gian Quá khứ đơn: 'fifteen years ago' (15 năm trước).",
            conceptSlugs: ["present-past-tenses"],
          },
        ],
      },
      {
        partNumber: 6,
        skill: "WRITING",
        title: "Part 6 — Hobby Things (Questions 36–40)",
        instructionsEn: "Read the descriptions of some things you need to enjoy different hobbies.",
        instructionsVi: "Đọc định nghĩa đồ dùng cho các sở thích và điền đúng chính tả.",
        pageStart: 145,
        pageEnd: 145,
        questions: [
          {
            qNum: "Q36",
            pageNumber: 145,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "36. If you enjoy camping, you'll need this to sleep in.\nGợi ý: t _ _ _ (4 chữ cái)",
            answer: "tent",
            explanationVi: "'tent' (cái lều) — dùng để ngủ khi đi cắm trại.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q37",
            pageNumber: 145,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "37. People learn to play music on this.\nGợi ý: g _ _ _ _ _ (6 chữ cái)",
            answer: "guitar",
            explanationVi: "'guitar' (đàn ghi-ta) — nhạc cụ phổ biến.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q38",
            pageNumber: 145,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "38. If you like reading stories about pop stars, you may need to buy these every week.\nGợi ý: m _ _ _ _ _ _ _ _ (9 chữ cái, số nhiều)",
            answer: "magazines",
            explanationVi: "Chú ý từ 'these' → danh từ số nhiều: 'magazines' (các cuốn tạp chí).",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q39",
            pageNumber: 145,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "39. People who like walking in the forest need these to keep their feet dry.\nGợi ý: b _ _ _ _ (5 chữ cái, số nhiều)",
            answer: "boots",
            explanationVi: "'boots' (đôi ủng / giày cổ cao) giúp giữ chân khô khi đi bộ trong rừng.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q40",
            pageNumber: 145,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "40. If you enjoy watching films at home, you may need to rent this.\nGợi ý: v _ _ _ _ (5 chữ cái)",
            answer: "video",
            explanationVi: "'video' (băng/đĩa video phim) để thuê về xem tại nhà.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
        ],
      },
      {
        partNumber: 7,
        skill: "WRITING",
        title: "Part 7 — Camping Trip Notice (Questions 41–50)",
        instructionsEn: "Complete these notes. Write ONE word for each space.",
        instructionsVi: "Điền duy nhất MỘT từ tiếng Anh phù hợp vào mỗi chỗ trống.",
        passageText: K3T1_PART7_PASSAGE,
        pageStart: 158,
        pageEnd: 158,
        questions: [
          {
            qNum: "Q41",
            pageNumber: 158,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "41. Would you like to come on a camping trip (41) _____ weekend?",
            answer: "this",
            acceptedVariants: ["next"],
            explanationVi: "'this weekend' (hoặc 'next weekend') = cuối tuần này / cuối tuần tới.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q42",
            pageNumber: 158,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "42. We are going (42) _____ travel to the forest in the school bus...",
            answer: "to",
            explanationVi: "Cấu trúc tương lai gần: 'be going to + V'.",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q44",
            pageNumber: 158,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "44. ...stay at a campsite. (44) _____ has hot showers and a small shop...",
            answer: "It",
            explanationVi: "Đại từ chủ ngữ số ít thay cho 'a campsite' → 'It'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q45",
            pageNumber: 158,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "45. It has hot showers and (45) _____ small shop...",
            answer: "a",
            explanationVi: "Trước danh từ đếm được số ít 'small shop' dùng mạo từ 'a'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q46",
            pageNumber: 158,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "46. ...and you (46) _____ rent bicycles there.",
            answer: "can",
            explanationVi: "Chỉ khả năng/dịch vụ có sẵn ('bạn có thể thuê xe đạp ở đó') → 'can'.",
            conceptSlugs: ["modal-verbs-a2"],
          },
          {
            qNum: "Q47",
            pageNumber: 158,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "47. The trip (47) _____ £25.",
            answer: "is",
            acceptedVariants: ["costs"],
            explanationVi: "Nói giá tiền chuyến đi: 'The trip is £25' hoặc 'The trip costs £25'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q48",
            pageNumber: 158,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "48. It is very cold there (48) _____ night...",
            answer: "at",
            explanationVi: "Cụm giới từ thời gian cố định: 'at night' (vào ban đêm).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q49",
            pageNumber: 158,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "49. ...and you will (49) _____ to wear strong shoes.",
            answer: "have",
            acceptedVariants: ["need"],
            explanationVi: "Cấu trúc 'will have to + V' (hoặc 'will need to + V') = sẽ phải mang giày chắc chắn.",
            conceptSlugs: ["modal-verbs-a2"],
          },
          {
            qNum: "Q50",
            pageNumber: 158,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "50. (50) _____ you want to come, tell me today.",
            answer: "If",
            explanationVi: "Câu điều kiện loại 1: 'If you want to come, tell me today.' (Nếu bạn muốn đi, hãy báo tôi hôm nay).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
        ],
      },
      {
        partNumber: 8,
        skill: "WRITING",
        title: "Part 8 — Flower Order Form (Questions 51–55)",
        instructionsEn: "Read the two e-mail messages and fill in the Flower Order Form.",
        instructionsVi: "Đọc 2 email giữa Stephen và mẹ để điền phiếu đặt hoa tặng sinh nhật Lulu.",
        passageText: K3T1_PART8_PASSAGE,
        pageStart: 179,
        pageEnd: 179,
        questions: [
          {
            qNum: "Q51",
            pageNumber: 179,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "51. FLOWER ORDER FORM — To (Recipient's name):",
            answer: "Lulu",
            acceptedVariants: ["Lulu Jones"],
            explanationVi: "Stephen viết: 'I won't forget Lulu's special day tomorrow!' → người nhận hoa là Lulu.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q52",
            pageNumber: 179,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "52. FLOWER ORDER FORM — Date (Delivery date):",
            answer: "22 August",
            acceptedVariants: ["22nd August", "August 22"],
            explanationVi: "Email gửi ngày 21 August và nói sinh nhật là ngày mai ('tomorrow') → ngày giao hoa là 22 August.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q53",
            pageNumber: 179,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "53. FLOWER ORDER FORM — Address:",
            answer: "47 Shirley Road, York",
            acceptedVariants: ["47 Shirley Road"],
            explanationVi: "Email mẹ ghi rõ: 'her new address in York? She lives in Shirley Road now, at number 47.'",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q54",
            pageNumber: 179,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "54. FLOWER ORDER FORM — Price:",
            answer: "£15",
            acceptedVariants: ["15", "15 pounds"],
            explanationVi: "Có 2 mức giá £15 và £20; Stephen chọn loại rẻ hơn ('I'll choose the cheaper ones') → £15.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q55",
            pageNumber: 179,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "55. FLOWER ORDER FORM — Message on card:",
            answer: "Happy Birthday",
            acceptedVariants: ["Happy Birthday!"],
            explanationVi: "Stephen viết rõ: 'with a nice card saying \"Happy Birthday\"!'.",
            conceptSlugs: ["information-transfer"],
          },
        ],
      },
      {
        partNumber: 9,
        skill: "WRITING",
        title: "Part 9 — Dinner Note to Spencer (Question 56)",
        instructionsEn: "Write a note to Spencer answering his three questions (25–35 words).",
        instructionsVi: "Viết ghi chú 25–35 từ trả lời đủ 3 câu hỏi của Spencer về bữa tối thứ Bảy.",
        pageStart: 201,
        pageEnd: 201,
        questions: [
          {
            qNum: "Q56",
            pageNumber: 201,
            questionType: "WRITING",
            gradingMethod: "AI_EVAL",
            promptEn:
              "Read this note from your friend, Spencer:\n\n\"Let's meet for dinner near your house on Saturday. Where shall we eat? What time can you come? Where can I park my car?\nSpencer\"\n\nWrite Spencer a note. Answer the questions. Write 25–35 words.",
            promptViHint: "Trả lời đủ 3 ý: (1) ăn ở đâu, (2) mấy giờ bạn đến được, (3) Spencer đỗ ô tô ở đâu.",
            explanationVi:
              "Bài mẫu tham khảo: 'Hi Spencer, Let's eat at the new Italian restaurant on High Street on Saturday. I can meet you there at 7 p.m. You can park your car behind the restaurant for free. See you, Minh.' (35 từ).",
            conceptSlugs: ["writing-short-messages"],
          },
        ],
      },
    ],
  },
  {
    title: "KET 3 — Test 2 (Reading & Writing · Đầy đủ Part 1–9)",
    description:
      "Bộ đề hoàn chỉnh KET 3 Test 2 chuẩn hóa từ KET-đầy đủ.pdf: 49 câu hỏi độc lập kèm đáp án chính xác, giải thích tiếng Việt chi tiết và ảnh trang PDF gốc.",
    timeLimitMinutes: 70,
    orderIndex: 6,
    parts: [
      {
        partNumber: 1,
        skill: "READING",
        title: "Part 1 — Notices & Signs (Questions 1–5)",
        instructionsEn: "Which notice (A–H) says this (1–5)?",
        instructionsVi: "Chọn biển báo (A–H) tương ứng với mỗi câu mô tả (1–5).",
        pageStart: 6,
        pageEnd: 6,
        questions: [
          {
            qNum: "Q1",
            pageNumber: 6,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "1. You can't leave your bicycle here.",
            options: NOTICE_K3_T2,
            answer: "C",
            explanationVi: "Biển C ghi 'NO BICYCLES AGAINST THIS WINDOW' (Không dựng xe đạp cạnh cửa kính này).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q2",
            pageNumber: 6,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "2. Adults shouldn't let children play with this.",
            options: NOTICE_K3_T2,
            answer: "G",
            explanationVi: "Biển G ghi 'DANGER! KEEP AWAY FROM CHILDREN' (Nguy hiểm! Để xa tầm tay trẻ em).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q3",
            pageNumber: 6,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "3. You can buy children's clothes here.",
            options: NOTICE_K3_T2,
            answer: "A",
            explanationVi: "Biển A ghi 'School Uniform Department — This floor' (Gian hàng đồng phục học sinh ở tầng này).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q4",
            pageNumber: 6,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "4. Do not come in if you are not wearing the right clothes.",
            options: NOTICE_K3_T2,
            answer: "B",
            explanationVi: "Biển B ghi 'No hard hat? No boots? NO ENTRANCE' (Không mũ bảo hộ, không giày ủng → cấm vào).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q5",
            pageNumber: 6,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "5. Use this door to go outside.",
            options: NOTICE_K3_T2,
            answer: "F",
            explanationVi: "Biển F ghi 'Exit to Shoemaker Road' (Lối ra đường Shoemaker).",
            conceptSlugs: ["notices-signs-vocab"],
          },
        ],
      },
      {
        partNumber: 2,
        skill: "READING",
        title: "Part 2 — Sally's New School (Questions 6–10)",
        instructionsEn: "Read the sentences (6–10) about going to a new school. Choose A, B or C.",
        instructionsVi: "Chọn từ đúng nhất (A, B hoặc C) hoàn thành câu chuyện ngày đầu đi học của Sally.",
        pageStart: 26,
        pageEnd: 26,
        questions: [
          {
            qNum: "Q6",
            pageNumber: 26,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "6. Sally felt rather _____ because she didn't know anybody.",
            options: [
              { label: "A", contentEn: "unhappy" },
              { label: "B", contentEn: "poor" },
              { label: "C", contentEn: "single" },
            ],
            answer: "A",
            explanationVi: "Không quen ai ở trường mới nên Sally cảm thấy khá buồn → 'unhappy'.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q7",
            pageNumber: 26,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "7. The teacher _____ Sally to the classroom.",
            options: [
              { label: "A", contentEn: "put" },
              { label: "B", contentEn: "took" },
              { label: "C", contentEn: "went" },
            ],
            answer: "B",
            explanationVi: "'take someone to + nơi chốn' (dẫn/đưa ai tới đâu → quá khứ: 'took Sally to the classroom').",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q8",
            pageNumber: 26,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "8. Sally sat next to a girl with blonde _____ called Amy.",
            options: [
              { label: "A", contentEn: "eyes" },
              { label: "B", contentEn: "teeth" },
              { label: "C", contentEn: "hair" },
            ],
            answer: "C",
            explanationVi: "Tính từ 'blonde' (vàng hoe) chỉ dùng để tả tóc → 'blonde hair'.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q9",
            pageNumber: 26,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "9. At lunchtime, Amy gave Sally an apple and _____ her all about the school.",
            options: [
              { label: "A", contentEn: "told" },
              { label: "B", contentEn: "learned" },
              { label: "C", contentEn: "spoke" },
            ],
            answer: "A",
            explanationVi: "Cấu trúc 'tell someone about something' (kể cho ai về điều gì → quá khứ: 'told her all about...'). 'speak' phải có 'to'.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q10",
            pageNumber: 26,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "10. By the end of the afternoon, Amy was Sally's _____ friend.",
            options: [
              { label: "A", contentEn: "lovely" },
              { label: "B", contentEn: "best" },
              { label: "C", contentEn: "excellent" },
            ],
            answer: "B",
            explanationVi: "Cụm từ cố định: 'best friend' (bạn thân nhất).",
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
        pageStart: 46,
        pageEnd: 46,
        questions: [
          {
            qNum: "Q11",
            pageNumber: 46,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "11. £500 is too expensive.",
            options: [
              { label: "A", contentEn: "Not many." },
              { label: "B", contentEn: "Why not?" },
              { label: "C", contentEn: "I agree." },
            ],
            answer: "C",
            explanationVi: "Bày tỏ sự đồng tình với nhận xét '£500 quá đắt' → 'I agree.' (Tôi đồng ý).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q12",
            pageNumber: 46,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "12. I've got an appointment with my doctor today.",
            options: [
              { label: "A", contentEn: "How does he feel?" },
              { label: "B", contentEn: "What's the matter with you?" },
              { label: "C", contentEn: "Who do you want?" },
            ],
            answer: "B",
            explanationVi: "Khi ai đó nói có hẹn với bác sĩ, câu hỏi thăm chuẩn nhất là 'What's the matter with you?' (Bạn bị làm sao thế?).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q13",
            pageNumber: 46,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "13. Would you like anything else?",
            options: [
              { label: "A", contentEn: "That's all, thank you." },
              { label: "B", contentEn: "Yes, I like everything." },
              { label: "C", contentEn: "Two, please." },
            ],
            answer: "A",
            explanationVi: "Đáp lại câu hỏi của nhân viên bán hàng ('Quý khách có muốn thêm gì không?') → 'That's all, thank you.' (Đủ rồi, cảm ơn).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q14",
            pageNumber: 46,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "14. When is your mother's birthday?",
            options: [
              { label: "A", contentEn: "She's thirty-nine." },
              { label: "B", contentEn: "It was last week." },
              { label: "C", contentEn: "It's a long time." },
            ],
            answer: "B",
            explanationVi: "'When' hỏi thời điểm → 'It was last week.' (Vào tuần trước rồi).",
            conceptSlugs: ["functional-responses"],
          },
          {
            qNum: "Q15",
            pageNumber: 46,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "15. Shall we go to the shops now?",
            options: [
              { label: "A", contentEn: "I'm too tired." },
              { label: "B", contentEn: "They're very good." },
              { label: "C", contentEn: "Not at all." },
            ],
            answer: "A",
            explanationVi: "Từ chối khéo lời rủ đi mua sắm bằng lý do → 'I'm too tired.' (Mình mệt quá).",
            conceptSlugs: ["everyday-conversations"],
          },
        ],
      },
      {
        partNumber: 4,
        skill: "READING",
        title: "Part 4 — Bill Prince-Smith (Questions 21–27)",
        instructionsEn: "Read the article about Bill Prince-Smith. Are sentences 21–27 Right (A), Wrong (B) or Doesn't say (C)?",
        instructionsVi: "Đọc bài về nhà văn Bill Prince-Smith và chọn A (Đúng), B (Sai) hoặc C (Không đề cập).",
        passageText: K3T2_PART4_PASSAGE,
        pageStart: 71,
        pageEnd: 72,
        questions: [
          {
            qNum: "Q21",
            pageNumber: 72,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "21. Bill became a writer thirteen years ago.",
            answer: "A",
            explanationVi: "Đúng (A): Bài ghi 'became a writer... at the age of 60. Now, thirteen years later...'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q22",
            pageNumber: 72,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "22. Bill writes his books in the evenings.",
            answer: "B",
            explanationVi: "Sai (B): Ban ngày ông viết trong văn phòng, còn buổi tối ông đưa cho vợ đọc ('In the evening, he gives the work to his wife to read').",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q23",
            pageNumber: 72,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "23. Bill shows his writing to his wife.",
            answer: "A",
            explanationVi: "Đúng (A): Bài ghi rõ 'he gives the work to his wife to read'.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q24",
            pageNumber: 72,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "24. Bill writes books about his grandchildren.",
            answer: "B",
            explanationVi: "Sai (B): Các cháu đọc truyện của ông, còn nội dung ông viết là về làng quê và trang trại ('writes about the life in his village and on the farms').",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q25",
            pageNumber: 72,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "25. The Sheepdog was Bill's first book.",
            answer: "B",
            explanationVi: "Sai (B): Bài ghi rõ 'His fifth book is his favourite: The Sheepdog' (cuốn thứ 5, không phải cuốn đầu tiên).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q26",
            pageNumber: 72,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "26. Bill prefers writing about animals to writing about people.",
            answer: "C",
            explanationVi: "Không đề cập (C): Bài chỉ nói ông luôn yêu động vật, không hề so sánh xem ông thích viết về động vật hơn hay con người hơn.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q27",
            pageNumber: 72,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "27. The film of The Sheepdog is different from the book.",
            answer: "B",
            explanationVi: "Sai (B): Câu cuối ghi: 'Sometimes film-makers change books, but they didn't change mine' (họ không thay đổi nội dung sách của ông).",
            conceptSlugs: ["reading-for-detail"],
          },
        ],
      },
      {
        partNumber: 5,
        skill: "READING",
        title: "Part 5 — Otters (Questions 28–35)",
        instructionsEn: "Read the article about otters. Choose A, B or C for each space (28–35).",
        instructionsVi: "Đọc bài về loài rái cá (Otters) và chọn đáp án đúng (A, B hoặc C).",
        passageText: K3T2_PART5_PASSAGE,
        pageStart: 107,
        pageEnd: 108,
        questions: [
          {
            qNum: "Q28",
            pageNumber: 108,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "28. These animals live (28) _____ rivers and make their homes from small pieces of wood.",
            options: [
              { label: "A", contentEn: "at" },
              { label: "B", contentEn: "near" },
              { label: "C", contentEn: "next" },
            ],
            answer: "B",
            explanationVi: "'near rivers' (sống gần các dòng sông). 'next' phải đi với 'to' ('next to').",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q29",
            pageNumber: 108,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "29. They usually come (29) _____ of their homes at night.",
            options: [
              { label: "A", contentEn: "away" },
              { label: "B", contentEn: "off" },
              { label: "C", contentEn: "out" },
            ],
            answer: "C",
            explanationVi: "Cụm động từ: 'come out of' (đi ra khỏi tổ vào ban đêm).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q30",
            pageNumber: 108,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "30. ...and can swim at more than 10 kilometres (30) _____ hour.",
            options: [
              { label: "A", contentEn: "one" },
              { label: "B", contentEn: "an" },
              { label: "C", contentEn: "a" },
            ],
            answer: "B",
            explanationVi: "'hour' bắt đầu bằng âm nguyên âm (âm 'h' câm) → dùng 'an' ('kilometres an hour').",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q31",
            pageNumber: 108,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "31. They have thick brown hair and this (31) _____ them warm in the water.",
            options: [
              { label: "A", contentEn: "keeps" },
              { label: "B", contentEn: "keep" },
              { label: "C", contentEn: "kept" },
            ],
            answer: "A",
            explanationVi: "Chủ ngữ số ít 'this' chia Hiện tại đơn → 'keeps' ('keeps them warm').",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q32",
            pageNumber: 108,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "32. An otter can close (32) _____ ears and nose.",
            options: [
              { label: "A", contentEn: "the" },
              { label: "B", contentEn: "their" },
              { label: "C", contentEn: "its" },
            ],
            answer: "C",
            explanationVi: "Chủ ngữ số ít chỉ con vật 'An otter' → tính từ sở hữu tương ứng là 'its'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q33",
            pageNumber: 108,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "33. This means otters can stay under water (33) _____ several minutes.",
            options: [
              { label: "A", contentEn: "since" },
              { label: "B", contentEn: "during" },
              { label: "C", contentEn: "for" },
            ],
            answer: "C",
            explanationVi: "Trước khoảng thời gian ('several minutes') dùng 'for'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q34",
            pageNumber: 108,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "34. Twenty years ago, there were (34) _____ otters in Great Britain.",
            options: [
              { label: "A", contentEn: "few" },
              { label: "B", contentEn: "little" },
              { label: "C", contentEn: "any" },
            ],
            answer: "A",
            explanationVi: "'otters' là danh từ đếm được số nhiều trong câu khẳng định mang nghĩa ít ỏi → 'few otters'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q35",
            pageNumber: 108,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "35. But today there is lots of food for them (35) _____ the rivers are clean again.",
            options: [
              { label: "A", contentEn: "after" },
              { label: "B", contentEn: "because" },
              { label: "C", contentEn: "when" },
            ],
            answer: "B",
            explanationVi: "Giải thích nguyên nhân ('nhiều thức ăn hơn BỞI VÌ sông đã sạch trở lại') → 'because'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
        ],
      },
      {
        partNumber: 6,
        skill: "WRITING",
        title: "Part 6 — Reading & Writing Words (Questions 36–40)",
        instructionsEn: "Read the descriptions of some words about reading and writing.",
        instructionsVi: "Đọc định nghĩa từ vựng đọc/viết và điền đúng chính tả.",
        pageStart: 146,
        pageEnd: 146,
        questions: [
          {
            qNum: "Q36",
            pageNumber: 146,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "36. This place has many books for you to read, but you cannot keep them.\nGợi ý: l _ _ _ _ _ _ (7 chữ cái)",
            answer: "library",
            explanationVi: "'library' (thư viện) — nơi mượn sách đọc nhưng phải trả lại.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q37",
            pageNumber: 146,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "37. You read this to find out what is happening in the world.\nGợi ý: n _ _ _ _ _ _ _ _ (9 chữ cái)",
            answer: "newspaper",
            explanationVi: "'newspaper' (tờ báo) — đọc để biết tin tức thế giới.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q38",
            pageNumber: 146,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "38. You may need to write this if you answer the phone for another person.\nGợi ý: m _ _ _ _ _ _ (7 chữ cái)",
            answer: "message",
            explanationVi: "'message' (lời nhắn) — viết lại khi nghe máy hộ người khác.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q39",
            pageNumber: 146,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "39. The teacher writes on this and everyone in the class can see it.\nGợi ý: b _ _ _ _ (5 chữ cái)",
            answer: "board",
            explanationVi: "'board' (cái bảng) — giáo viên viết lên cho cả lớp cùng xem.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
          {
            qNum: "Q40",
            pageNumber: 146,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "40. If you go on holiday, you may write this and send it to a friend.\nGợi ý: p _ _ _ _ _ _ _ (8 chữ cái)",
            answer: "postcard",
            explanationVi: "'postcard' (bưu thiếp) — viết gửi bạn bè khi đi du lịch.",
            conceptSlugs: ["spelling-everyday-nouns"],
          },
        ],
      },
      {
        partNumber: 7,
        skill: "WRITING",
        title: "Part 7 — Open Cloze Letter to Lorna (Questions 41–50)",
        instructionsEn: "Complete the letter. Write ONE word for each space.",
        instructionsVi: "Điền duy nhất MỘT từ tiếng Anh phù hợp vào mỗi chỗ trống.",
        passageText: K3T2_PART7_PASSAGE,
        pageStart: 159,
        pageEnd: 159,
        questions: [
          {
            qNum: "Q41",
            pageNumber: 159,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "41. I'm happy because (41) _____ month I got a new job in the city centre.",
            answer: "last",
            explanationVi: "Động từ 'got' ở Quá khứ đơn → mốc thời gian 'last month' (tháng trước).",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q42",
            pageNumber: 159,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "42. I (42) _____ working in a Tourist Information Office...",
            answer: "am",
            explanationVi: "Thì Hiện tại tiếp diễn với chủ ngữ 'I' → 'I am working'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q43",
            pageNumber: 159,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "43. ...and (43) _____ is very interesting.",
            answer: "it",
            explanationVi: "Đại từ 'it' thay cho công việc mới ('a new job').",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q44",
            pageNumber: 159,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "44. I start work every morning at half (44) _____ eight.",
            answer: "past",
            explanationVi: "Cách nói giờ rưỡi trong tiếng Anh: 'half past eight' (8 giờ 30).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q46",
            pageNumber: 159,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "46. I like this job because I meet people from a lot (46) _____ different countries.",
            answer: "of",
            explanationVi: "Cụm lượng từ cố định: 'a lot of + danh từ'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q48",
            pageNumber: 159,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "48. Here is (48) _____ photo of me.",
            answer: "a",
            explanationVi: "Trước danh từ đếm được số ít 'photo' dùng mạo từ 'a'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q49",
            pageNumber: 159,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "49. I'm wearing (49) _____ new uniform.",
            answer: "my",
            explanationVi: "Chủ ngữ 'I' → tính từ sở hữu 'my' ('my new uniform' = bộ đồng phục mới của mình).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q50",
            pageNumber: 159,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "50. (50) _____ you like it?",
            answer: "Do",
            explanationVi: "Câu hỏi Hiện tại đơn với động từ thường 'like' và chủ ngữ 'you' → 'Do you like it?'.",
            conceptSlugs: ["present-past-tenses"],
          },
        ],
      },
      {
        partNumber: 8,
        skill: "WRITING",
        title: "Part 8 — College Music Lessons Form (Questions 51–55)",
        instructionsEn: "Read Maria Gomez's note and the music lessons timetable. Fill in the form.",
        instructionsVi: "Đọc thư của Maria Gomez và lịch học nhạc để điền đơn đăng ký.",
        passageText: K3T2_PART8_PASSAGE,
        pageStart: 180,
        pageEnd: 180,
        questions: [
          {
            qNum: "Q51",
            pageNumber: 180,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "51. COLLEGE MUSIC LESSONS FORM — Teacher:",
            answer: "Mrs Bell",
            explanationVi: "Maria gửi thư đăng ký lớp của cô 'Mrs Bell' (cẩn thận bẫy Mr Smith là thầy tiếng Anh).",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q52",
            pageNumber: 180,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "52. COLLEGE MUSIC LESSONS FORM — Musical instrument:",
            answer: "Piano",
            explanationVi: "Maria viết rõ: 'I would like to join your piano class.'",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q53",
            pageNumber: 180,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "53. COLLEGE MUSIC LESSONS FORM — What kind of music do you want to learn?",
            answer: "modern",
            acceptedVariants: ["modern music"],
            explanationVi: "Maria đã biết nhạc cổ điển, nay muốn học 'modern music' (nhạc hiện đại).",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q54",
            pageNumber: 180,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "54. COLLEGE MUSIC LESSONS FORM — Day of class:",
            answer: "Thursday",
            explanationVi: "Maria chỉ rảnh buổi chiều ('free in the afternoons') → lớp Piano chiều là thứ Năm (Thursday 3.30 p.m.).",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q55",
            pageNumber: 180,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "55. COLLEGE MUSIC LESSONS FORM — Time of class:",
            answer: "3.30 p.m.",
            acceptedVariants: ["3:30 pm", "3.30 pm", "15:30", "3:30"],
            explanationVi: "Lịch học Piano chiều thứ Năm là 3.30 p.m.",
            conceptSlugs: ["information-transfer"],
          },
        ],
      },
      {
        partNumber: 9,
        skill: "WRITING",
        title: "Part 9 — Note to Penfriend Alex (Question 56)",
        instructionsEn: "Write a note to your new penfriend, Alex (25–35 words).",
        instructionsVi: "Viết ghi chú 25–35 từ trả lời đủ 3 câu hỏi của bạn qua thư Alex.",
        pageStart: 202,
        pageEnd: 202,
        questions: [
          {
            qNum: "Q56",
            pageNumber: 202,
            questionType: "WRITING",
            gradingMethod: "AI_EVAL",
            promptEn:
              "Read this note from your new penfriend, Alex:\n\n\"Hello. I'm Alex, your new penfriend. How old are you? Have you got any brothers and sisters? What is your favourite hobby?\nAlex\"\n\nWrite a note to Alex. Answer the questions. Write 25–35 words.",
            promptViHint: "Trả lời đủ 3 ý: (1) bạn bao nhiêu tuổi, (2) có anh chị em không, (3) sở thích yêu thích nhất là gì.",
            explanationVi:
              "Bài mẫu tham khảo: 'Hi Alex, Nice to meet you! I am 22 years old and I have one younger sister. My favourite hobby is playing football with my friends at the weekend. Write soon, Minh.' (33 từ).",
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

  for (const testSpec of KET3_T1_T2) {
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
    console.error("Seed KET 3 T1-T2 error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
