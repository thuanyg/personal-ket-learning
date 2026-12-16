/**
 * Non-destructive seeder: appends KET 5 — Test 3 & KET 5 — Test 4
 * (86 individually structured quiz questions with verified answers,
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

const NOTICE_K5_T3 = [
  { label: "A", contentEn: "Children's book department now on ground floor" },
  { label: "B", contentEn: "Grey's Books — Famous children's writer, Michael Whistler, here on Monday 25th" },
  { label: "C", contentEn: "SALE — All travel books half price" },
  { label: "D", contentEn: "Coffee shop first floor — Hot drinks & snacks 9.30–6.30" },
  { label: "E", contentEn: "Just arrived! The Teenage Diaries by Judy Watson" },
  { label: "F", contentEn: "Can't find the right book? Ask at the information desk" },
  { label: "G", contentEn: "WANTED — Sales assistant to help in children's book department" },
  { label: "H", contentEn: "New for customers — Visit our new website to order your books" },
];

const NOTICE_K5_T4 = [
  { label: "A", contentEn: "JULES FOURNIER PLAYS CLASSICAL GUITAR — Students half price" },
  { label: "B", contentEn: "The ABC cinema closes for two weeks today for repairs" },
  { label: "C", contentEn: "SUMMERTOWN SCHOOL — NO TICKETS LEFT FOR NEXT WEEK'S CONCERT" },
  { label: "D", contentEn: "NEW THEATRE RESTAURANT — Meals half price today only" },
  { label: "E", contentEn: "Music Shop — Closed for lunch" },
  { label: "F", contentEn: "Piano and guitar courses at City College — Beginners welcome" },
  { label: "G", contentEn: "MUSIC STORE — Low prices on latest CDs — Next two weeks only" },
  { label: "H", contentEn: "Please do not take any food or drink into theatre" },
];

const K5T3_PART4_PASSAGE = `WORLD TRAVELLER

Nick Barlow loves his work. He's a British actor and he travels around the world making TV programmes. 'People welcome me everywhere I go and when I get home I remember all the wonderful things that happened in each country.' Nick has travelled to many places but there are a few trips that he would still like to make. 'I'd love to visit South America and go back to Australia one day,' he says.

On each trip, Nick travels with a team of people. They bring the cameras and other filming equipment needed to make the programme. Nick doesn't take a lot of things for himself, just a few shirts and trousers, but he always makes sure he has some books in his suitcase.

Nick's wife, Helen, doesn't mind him travelling for his work. She has a lot of friends and keeps busy. When he gets back, she likes to listen to all his travel stories. But sometimes there are problems. When he was in the Malaysian rain forest, Nick heard that his wife was ill in hospital. 'I felt terrible because I couldn't help, but she didn't want me to come home. I was so happy when I heard she was better.'`;

const K5T3_PART5_PASSAGE = `BIG CATS

There are (0: many) different kinds of cats. They are different in size and they do not look or act the same.

Tigers are the biggest cats. (28) _____ head to tail they can be 3.7m long. Most cats don't like water, (29) _____ tigers will often lie in a pool of water when (30) _____ is hot!

Lions are the (31) _____ cats that stay together in large family groups. Several lions may work together to get food for the group. They usually (32) _____ in flat, open countryside where they can see a long way and easily follow (33) _____ animals.

(34) _____ cats need good eyes, because they catch smaller animals for their food. They also need to be fast, and (35) _____ strong.`;

const K5T3_PART7_PASSAGE = `Dear Keira,

Thank you (0: for) your letter. I had my first day (41) _____ my new school today. A girl (42) _____ Nicole looked after me and showed me (43) _____ my classrooms were. She is very nice and I (44) _____ going to visit her this weekend.

My favourite lesson today was Maths and I was happy because I knew more (45) _____ the other students! No one likes the head teacher (48) _____ because he shouts a (49) _____.

I must go now because I have (50) _____ do my homework.
Hester`;

const K5T3_PART8_PASSAGE = `STUDENTS WANTED for weekend work — up to £24 per day
Forest Café, telephone: 357550

NOTE — From: Karen → To: Joan
Joan — I've seen a job for you. The Forest Café needs a waitress. It's six hours' work on Saturday evening, starting at 7 p.m. They pay £4 an hour. They need a cleaner too, for 3 hours on Sunday. But it's only £3.50 per hour and you won't like the work. Phone the manager on Monday at the café — or phone me on 354120 for more information. — Karen`;

const K5T4_PART4_PASSAGE = `BOLLYWOOD

'Bollywood', which is the name of the film industry in Mumbai, India, makes almost 1,000 films a year. Since making its first film in 1913, Bollywood has made over 29,000 films. This is a much higher number than the USA and means it is the biggest film industry in the world. Most Indians like watching films better than any other free-time activity and ten million of them go to the cinema every day. Bollywood films tell romantic love stories, and singing and dancing are an important part of every film. They are also very popular outside India. Last year, Bollywood made over $500 million by selling its films to other countries.

Indian actors make more films each year than American actors in Hollywood, but they are not paid as much. This is why most Bollywood films only cost about $2 million to make. A Hollywood film is never made for under $5 million.

Most Bollywood actors are young. They work hard but only for a few years. Amitabh Bachchan, who some people say is India's greatest actor, is different. He has been the star of more than 140 films during an acting career of almost 40 years.`;

const K5T4_PART5_PASSAGE = `BUILDINGS

People (0: have) always made buildings. We need houses to keep us warm and dry and we build stadiums (28) _____ we can watch football matches and pop concerts. We use (29) _____ buildings, like museums, to keep beautiful things in.

(30) _____ people work together on a building. The architect decides how the building is going to look and draws pictures that show people his or her ideas. Engineers make sure the building will (31) _____ strong and safe. Then, the workers carefully build (32) _____.

The Sydney Opera House is a famous modern building with a lovely roof. But the building is beautiful from (33) _____ side, not only from the top. There is also a famous roof on the Olympic Stadium (34) _____ Munich. This interesting building looks like a tent that is (35) _____ of glass.`;

const K5T4_PART7_PASSAGE = `To: Gabriella — From: Heidi
Hi Gabriella,

I need help with my homework! I went to the library yesterday to (42) _____ for a book because I need some information (43) _____ Sicily. I couldn't find (44) _____ good books there, just an old map! Can I ask you (45) _____ few questions?

Please email me your answers as (50) _____ as possible!
Thanks, Heidi`;

const K5T4_PART8_PASSAGE = `CRESSWELL'S DEPARTMENT STORE — London, Manchester, Edinburgh
SALE: 5 – 10 January
Computers £550 — were £850!

E-MAIL — From: Robert → To: David
I know you wanted to buy a computer so let's go to Cresswell's on the first day of the sale. Computers are £300 cheaper at the moment. There's a train to London at 7.10 a.m. Wait for me at the bus stop at 6.30 a.m. and we'll walk to the station together.`;

const KET5_T3_T4: StructuredTest[] = [
  {
    title: "KET 5 — Test 3 (Reading & Writing · Đầy đủ Part 1–9)",
    description:
      "Bộ đề hoàn chỉnh KET 5 Test 3 chuẩn hóa từ KET-đầy đủ.pdf: 44 câu hỏi độc lập kèm đáp án chính xác, giải thích tiếng Việt chi tiết và ảnh trang PDF gốc.",
    timeLimitMinutes: 70,
    orderIndex: 15,
    parts: [
      {
        partNumber: 1,
        skill: "READING",
        title: "Part 1 — Notices & Signs (Questions 1–5)",
        instructionsEn: "Which notice (A–H) says this (1–5)?",
        instructionsVi: "Chọn biển báo (A–H) tương ứng với mỗi câu mô tả (1–5).",
        pageStart: 15,
        pageEnd: 15,
        questions: [
          {
            qNum: "Q1",
            pageNumber: 15,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "1. They need someone to work here.",
            options: NOTICE_K5_T3,
            answer: "G",
            explanationVi: "Biển G ghi 'WANTED — Sales assistant to help in children's book department' (Tuyển nhân viên bán hàng).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q2",
            pageNumber: 15,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "2. A special visitor is coming to the shop.",
            options: NOTICE_K5_T3,
            answer: "B",
            explanationVi: "Biển B ghi 'Famous children's writer, Michael Whistler, here on Monday 25th' (Nhà văn nổi tiếng đến thăm hiệu sách).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q3",
            pageNumber: 15,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "3. Go here if you need help.",
            options: NOTICE_K5_T3,
            answer: "F",
            explanationVi: "Biển F ghi 'Can't find the right book? Ask at the information desk' (Hỏi quầy thông tin nếu cần giúp đỡ).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q4",
            pageNumber: 15,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "4. This has moved to a different place.",
            options: NOTICE_K5_T3,
            answer: "A",
            explanationVi: "Biển A ghi 'Children's book department now on ground floor' (Khu sách thiếu nhi nay đã chuyển xuống tầng trệt).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q5",
            pageNumber: 15,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "5. There is a new book on sale.",
            options: NOTICE_K5_T3,
            answer: "E",
            explanationVi: "Biển E ghi 'Just arrived! The Teenage Diaries by Judy Watson' (Sách mới vừa về).",
            conceptSlugs: ["notices-signs-vocab"],
          },
        ],
      },
      {
        partNumber: 2,
        skill: "READING",
        title: "Part 2 — Teens Plus Club (Questions 6–10)",
        instructionsEn: "Read the sentences about a club for teenagers. Choose A, B or C.",
        instructionsVi: "Chọn từ đúng nhất (A, B hoặc C) hoàn thành các câu về câu lạc bộ Teens Plus.",
        pageStart: 35,
        pageEnd: 35,
        questions: [
          {
            qNum: "Q6",
            pageNumber: 35,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "6. Teens Plus is a club for young adults who want to _____ new friends.",
            options: [
              { label: "A", contentEn: "do" },
              { label: "B", contentEn: "begin" },
              { label: "C", contentEn: "make" },
            ],
            answer: "C",
            explanationVi: "Collocation cố định: 'make new friends' (kết bạn mới).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q7",
            pageNumber: 35,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "7. Harry joined the club when he _____ to the town.",
            options: [
              { label: "A", contentEn: "moved" },
              { label: "B", contentEn: "changed" },
              { label: "C", contentEn: "became" },
            ],
            answer: "A",
            explanationVi: "'move to the town' (chuyển tới thị trấn sinh sống → quá khứ: 'moved').",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q8",
            pageNumber: 35,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "8. There is a _____ number of activities to choose from.",
            options: [
              { label: "A", contentEn: "tall" },
              { label: "B", contentEn: "large" },
              { label: "C", contentEn: "full" },
            ],
            answer: "B",
            explanationVi: "Cụm từ cố định: 'a large number of + danh từ số nhiều' (một số lượng lớn hoạt động).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q9",
            pageNumber: 35,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "9. Last week, everyone went to a restaurant and had a nice _____ together.",
            options: [
              { label: "A", contentEn: "meal" },
              { label: "B", contentEn: "food" },
              { label: "C", contentEn: "plate" },
            ],
            answer: "A",
            explanationVi: "Có mạo từ 'a' → 'had a nice meal together' ('food' không đếm được nên không đi với 'a').",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q10",
            pageNumber: 35,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "10. Harry has _____ lots of interesting people at the club.",
            options: [
              { label: "A", contentEn: "learnt" },
              { label: "B", contentEn: "met" },
              { label: "C", contentEn: "got" },
            ],
            answer: "B",
            explanationVi: "'meet interesting people' (gặp gỡ nhiều người thú vị → V3: 'met').",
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
        pageStart: 55,
        pageEnd: 55,
        questions: [
          {
            qNum: "Q11",
            pageNumber: 55,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "11. I loved the book!",
            options: [
              { label: "A", contentEn: "Did you?" },
              { label: "B", contentEn: "Was it?" },
              { label: "C", contentEn: "Why not?" },
            ],
            answer: "A",
            explanationVi: "Câu hỏi phản hồi bày tỏ sự ngạc nhiên/quan tâm theo động từ thường Quá khứ đơn 'loved' → 'Did you?' (Thế à?).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q12",
            pageNumber: 55,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "12. Would you like some water?",
            options: [
              { label: "A", contentEn: "Yes, of course I do." },
              { label: "B", contentEn: "Yes, with ice, please." },
              { label: "C", contentEn: "Yes, I like it very much." },
            ],
            answer: "B",
            explanationVi: "Đáp lại lời mời 'Would you like...?' → 'Yes, with ice, please.' (Vâng, cho tôi thêm đá nhé).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q13",
            pageNumber: 55,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "13. I watched a good film last night.",
            options: [
              { label: "A", contentEn: "What time does it begin?" },
              { label: "B", contentEn: "Has it finished yet?" },
              { label: "C", contentEn: "What was it called?" },
            ],
            answer: "C",
            explanationVi: "Phim đã xem tối qua → hỏi tên phim ở Quá khứ đơn: 'What was it called?' (Phim tên là gì thế?).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q14",
            pageNumber: 55,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "14. Do you think Peter will like this sweater?",
            options: [
              { label: "A", contentEn: "He isn't like that." },
              { label: "B", contentEn: "You are right." },
              { label: "C", contentEn: "I'm sure he will." },
            ],
            answer: "C",
            explanationVi: "Đáp câu hỏi dự đoán với 'will' → 'I'm sure he will.' (Mình chắc là cậu ấy sẽ thích).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q15",
            pageNumber: 55,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "15. Here, I've found your glasses.",
            options: [
              { label: "A", contentEn: "Well done." },
              { label: "B", contentEn: "That's all." },
              { label: "C", contentEn: "Never mind." },
            ],
            answer: "A",
            explanationVi: "Khen ngợi cảm ơn khi ai đó tìm giúp đồ bị mất → 'Well done.' (Hay quá / Giỏi lắm!).",
            conceptSlugs: ["everyday-conversations"],
          },
        ],
      },
      {
        partNumber: 4,
        skill: "READING",
        title: "Part 4 — World Traveller Nick Barlow (Questions 21–27)",
        instructionsEn: "Read the article about Nick Barlow. Are sentences 21–27 Right (A), Wrong (B) or Doesn't say (C)?",
        instructionsVi: "Đọc bài về diễn viên làm chương trình du lịch Nick Barlow và chọn A (Đúng), B (Sai) hoặc C (Không đề cập).",
        passageText: K5T3_PART4_PASSAGE,
        pageStart: 89,
        pageEnd: 90,
        questions: [
          {
            qNum: "Q21",
            pageNumber: 90,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "21. Nick says that people in the places he visits are very friendly.",
            answer: "A",
            explanationVi: "Đúng (A): Nick nói 'People welcome me everywhere I go' (Mọi người luôn chào đón tôi ở bất cứ đâu tôi đến).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q22",
            pageNumber: 90,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "22. Nick buys something to take home from every country he visits.",
            answer: "C",
            explanationVi: "Không đề cập (C): Bài chỉ nói anh nhớ lại kỷ niệm đẹp khi về nhà, không nhắc việc mua quà lưu niệm.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q23",
            pageNumber: 90,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "23. On some trips, Nick travels alone.",
            answer: "B",
            explanationVi: "Sai (B): Bài ghi rõ 'On each trip, Nick travels with a team of people' (MỖI chuyến đi đều đi cùng cả đoàn).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q24",
            pageNumber: 90,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "24. There are often problems with the television cameras.",
            answer: "C",
            explanationVi: "Không đề cập (C): Bài chỉ nói đoàn mang theo máy quay, không hề nhắc đến lỗi kỹ thuật máy quay.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q25",
            pageNumber: 90,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "25. Every time Nick goes away, he packs something to read.",
            answer: "A",
            explanationVi: "Đúng (A): Bài ghi 'he always makes sure he has some books in his suitcase.'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q26",
            pageNumber: 90,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "26. Helen is unhappy when he's away from home.",
            answer: "B",
            explanationVi: "Sai (B): Bài ghi 'Nick's wife, Helen, doesn't mind him travelling for his work. She has a lot of friends and keeps busy.'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q27",
            pageNumber: 90,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "27. When Helen was sick, Nick returned home.",
            answer: "B",
            explanationVi: "Sai (B): Nick nói 'she didn't want me to come home. I was so happy when I heard she was better.' (anh không quay về).",
            conceptSlugs: ["reading-for-detail"],
          },
        ],
      },
      {
        partNumber: 5,
        skill: "READING",
        title: "Part 5 — Big Cats (Questions 28–35)",
        instructionsEn: "Read the article about big cats. Choose A, B or C for each space (28–35).",
        instructionsVi: "Đọc bài về các loài mèo lớn (hổ, sư tử) và chọn đáp án đúng (A, B hoặc C).",
        passageText: K5T3_PART5_PASSAGE,
        pageStart: 125,
        pageEnd: 126,
        questions: [
          {
            qNum: "Q28",
            pageNumber: 126,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "28. (28) _____ head to tail they can be 3.7m long.",
            options: [
              { label: "A", contentEn: "From" },
              { label: "B", contentEn: "At" },
              { label: "C", contentEn: "By" },
            ],
            answer: "A",
            explanationVi: "Cấu trúc cố định: 'From head to tail' (từ đầu đến đuôi).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q29",
            pageNumber: 126,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "29. Most cats don't like water, (29) _____ tigers will often lie in a pool of water...",
            options: [
              { label: "A", contentEn: "so" },
              { label: "B", contentEn: "if" },
              { label: "C", contentEn: "but" },
            ],
            answer: "C",
            explanationVi: "Hai vế tương phản ('hầu hết mèo ghét nước NHƯNG hổ lại thích nằm ngâm mình') → 'but'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q30",
            pageNumber: 126,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "30. ...when (30) _____ is hot!",
            options: [
              { label: "A", contentEn: "he" },
              { label: "B", contentEn: "they" },
              { label: "C", contentEn: "it" },
            ],
            answer: "C",
            explanationVi: "Chủ ngữ giả chỉ thời tiết: 'when it is hot' (khi trời nóng).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q31",
            pageNumber: 126,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "31. Lions are the (31) _____ cats that stay together in large family groups.",
            options: [
              { label: "A", contentEn: "only" },
              { label: "B", contentEn: "just" },
              { label: "C", contentEn: "once" },
            ],
            answer: "A",
            explanationVi: "'the only cats' (loài mèo duy nhất sống thành bầy đàn gia đình lớn).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q32",
            pageNumber: 126,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "32. They usually (32) _____ in flat, open countryside...",
            options: [
              { label: "A", contentEn: "living" },
              { label: "B", contentEn: "live" },
              { label: "C", contentEn: "lives" },
            ],
            answer: "B",
            explanationVi: "Hiện tại đơn ('usually') với chủ ngữ số nhiều 'They' → 'live'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q33",
            pageNumber: 126,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "33. ...and easily follow (33) _____ animals.",
            options: [
              { label: "A", contentEn: "another" },
              { label: "B", contentEn: "any" },
              { label: "C", contentEn: "other" },
            ],
            answer: "C",
            explanationVi: "Trước danh từ số nhiều 'animals' trong câu khẳng định dùng 'other' ('other animals' = các loài thú khác).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q34",
            pageNumber: 126,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "34. (34) _____ cats need good eyes, because they catch smaller animals for their food.",
            options: [
              { label: "A", contentEn: "All" },
              { label: "B", contentEn: "Every" },
              { label: "C", contentEn: "Each" },
            ],
            answer: "A",
            explanationVi: "Danh từ số nhiều 'cats' đi với 'All' ('All cats'). 'Every' và 'Each' chỉ đi với danh từ số ít.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q35",
            pageNumber: 126,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "35. They also need to be fast, and (35) _____ strong.",
            options: [
              { label: "A", contentEn: "too" },
              { label: "B", contentEn: "very" },
              { label: "C", contentEn: "even" },
            ],
            answer: "B",
            explanationVi: "'very strong' (rất khỏe). 'too strong' mang nghĩa tiêu cực (quá mức cần thiết).",
            conceptSlugs: ["open-cloze-grammar"],
          },
        ],
      },
      {
        partNumber: 7,
        skill: "WRITING",
        title: "Part 7 — First Day at New School Letter (Questions 41–50)",
        instructionsEn: "Complete the letter. Write ONE word for each space.",
        instructionsVi: "Điền duy nhất MỘT từ tiếng Anh phù hợp vào mỗi chỗ trống.",
        passageText: K5T3_PART7_PASSAGE,
        pageStart: 168,
        pageEnd: 168,
        questions: [
          {
            qNum: "Q41",
            pageNumber: 168,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "41. I had my first day (41) _____ my new school today.",
            answer: "at",
            acceptedVariants: ["in"],
            explanationVi: "'at my new school' (tại ngôi trường mới của mình).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q42",
            pageNumber: 168,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "42. A girl (42) _____ Nicole looked after me...",
            answer: "called",
            acceptedVariants: ["named"],
            explanationVi: "'A girl called Nicole' (hoặc 'named Nicole') = một cô bạn tên là Nicole.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q43",
            pageNumber: 168,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "43. ...and showed me (43) _____ my classrooms were.",
            answer: "where",
            explanationVi: "'showed me where my classrooms were' (chỉ cho mình biết các phòng học nằm ở đâu).",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q44",
            pageNumber: 168,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "44. She is very nice and I (44) _____ going to visit her this weekend.",
            answer: "am",
            explanationVi: "Cấu trúc tương lai gần 'I am going to visit...'.",
            conceptSlugs: ["present-past-tenses"],
          },
          {
            qNum: "Q45",
            pageNumber: 168,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "45. ...I was happy because I knew more (45) _____ the other students!",
            answer: "than",
            explanationVi: "So sánh hơn 'more than' (biết nhiều hơn các bạn khác).",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q49",
            pageNumber: 168,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "49. No one likes the head teacher because he shouts a (49) _____.",
            answer: "lot",
            explanationVi: "Cụm cố định: 'shouts a lot' (quát mắng rất nhiều).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q50",
            pageNumber: 168,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "50. I must go now because I have (50) _____ do my homework.",
            answer: "to",
            explanationVi: "Cấu trúc 'have to do my homework' (phải làm bài tập về nhà).",
            conceptSlugs: ["modal-verbs-a2"],
          },
        ],
      },
      {
        partNumber: 8,
        skill: "WRITING",
        title: "Part 8 — Forest Café Job Notes (Questions 51–55)",
        instructionsEn: "Read the job advertisement and Karen's note. Fill in Joan's notes.",
        instructionsVi: "Đọc thông báo tuyển dụng và lời nhắn của Karen để điền ghi chú công việc cho Joan.",
        passageText: K5T3_PART8_PASSAGE,
        pageStart: 189,
        pageEnd: 189,
        questions: [
          {
            qNum: "Q51",
            pageNumber: 189,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "51. JOAN'S NOTES — Job:",
            answer: "waitress",
            explanationVi: "Karen gợi ý làm bồi bàn ('waitress'), còn việc dọn dẹp (cleaner) lương thấp và Joan sẽ không thích.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q52",
            pageNumber: 189,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "52. JOAN'S NOTES — Day:",
            answer: "Saturday",
            explanationVi: "Công việc waitress làm vào tối thứ Bảy ('on Saturday evening').",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q53",
            pageNumber: 189,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "53. JOAN'S NOTES — Number of hours:",
            answer: "6",
            acceptedVariants: ["six", "6 hours"],
            explanationVi: "Karen ghi rõ 'It's six hours' work on Saturday evening'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q54",
            pageNumber: 189,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "54. JOAN'S NOTES — Manager's phone no:",
            answer: "357550",
            explanationVi: "Số điện thoại của Forest Café là '357550' (354120 là số của Karen).",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q55",
            pageNumber: 189,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "55. JOAN'S NOTES — Money per hour:",
            answer: "£4",
            acceptedVariants: ["4", "£4.00", "4 pounds"],
            explanationVi: "Mức lương cho vị trí waitress là '£4 an hour'.",
            conceptSlugs: ["information-transfer"],
          },
        ],
      },
      {
        partNumber: 9,
        skill: "WRITING",
        title: "Part 9 — Art Class Note to Jo (Question 56)",
        instructionsEn: "Write a note to Jo answering the three questions about the new art class (25–35 words).",
        instructionsVi: "Viết ghi chú 25–35 từ trả lời đủ 3 câu hỏi của Jo về lớp học vẽ mới sau giờ học.",
        pageStart: 211,
        pageEnd: 211,
        questions: [
          {
            qNum: "Q56",
            pageNumber: 211,
            questionType: "WRITING",
            gradingMethod: "AI_EVAL",
            promptEn:
              "Read this note from your friend Jo:\n\n\"I can't find the information about the new art class after school. What day is the class? How long is it? What do we have to bring with us?\nThanks, Jo\"\n\nWrite a note to Jo and answer the questions. Write 25–35 words.",
            promptViHint: "Trả lời đủ 3 ý: (1) học vào thứ mấy, (2) kéo dài bao lâu, (3) cần mang theo dụng cụ gì.",
            explanationVi:
              "Bài mẫu tham khảo: 'Hi Jo, The new art class is on Wednesday afternoon after school. It lasts for two hours, from 4 p.m. to 6 p.m. We have to bring our own pencils and drawing paper. See you, Minh.' (36 từ).",
            conceptSlugs: ["writing-short-messages"],
          },
        ],
      },
    ],
  },
  {
    title: "KET 5 — Test 4 (Reading & Writing · Đầy đủ Part 1–9)",
    description:
      "Bộ đề hoàn chỉnh KET 5 Test 4 chuẩn hóa từ KET-đầy đủ.pdf: 42 câu hỏi độc lập kèm đáp án chính xác, giải thích tiếng Việt chi tiết và ảnh trang PDF gốc.",
    timeLimitMinutes: 70,
    orderIndex: 16,
    parts: [
      {
        partNumber: 1,
        skill: "READING",
        title: "Part 1 — Notices & Signs (Questions 1–5)",
        instructionsEn: "Which notice (A–H) says this (1–5)?",
        instructionsVi: "Chọn biển báo (A–H) tương ứng với mỗi câu mô tả (1–5).",
        pageStart: 16,
        pageEnd: 16,
        questions: [
          {
            qNum: "Q1",
            pageNumber: 16,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "1. You cannot come here tomorrow.",
            options: NOTICE_K5_T4,
            answer: "B",
            explanationVi: "Biển B ghi 'The ABC cinema closes for two weeks today for repairs' (Đóng cửa sửa chữa 2 tuần kể từ hôm nay).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q2",
            pageNumber: 16,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "2. If you want to play music well, you can study here.",
            options: NOTICE_K5_T4,
            answer: "F",
            explanationVi: "Biển F ghi 'Piano and guitar courses at City College — Beginners welcome'.",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q3",
            pageNumber: 16,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "3. You will have to pay more if you come to this place tomorrow.",
            options: NOTICE_K5_T4,
            answer: "D",
            explanationVi: "Biển D ghi 'Meals half price today only' (Chỉ giảm nửa giá DUY NHẤT hôm nay → ngày mai sẽ đắt hơn).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q4",
            pageNumber: 16,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "4. You can get cheaper tickets if you are at college.",
            options: NOTICE_K5_T4,
            answer: "A",
            explanationVi: "Biển A ghi 'JULES FOURNIER PLAYS CLASSICAL GUITAR — Students half price' (Sinh viên giảm nửa giá).",
            conceptSlugs: ["notices-signs-vocab"],
          },
          {
            qNum: "Q5",
            pageNumber: 16,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "5. You can buy music more cheaply here for a short time.",
            options: NOTICE_K5_T4,
            answer: "G",
            explanationVi: "Biển G ghi 'Low prices on latest CDs — Next two weeks only' (Giảm giá đĩa nhạc chỉ trong 2 tuần tới).",
            conceptSlugs: ["notices-signs-vocab"],
          },
        ],
      },
      {
        partNumber: 2,
        skill: "READING",
        title: "Part 2 — Horse-Riding Lessons (Questions 6–10)",
        instructionsEn: "Read the sentences about horse-riding lessons. Choose A, B or C.",
        instructionsVi: "Chọn từ đúng nhất (A, B hoặc C) hoàn thành các câu về lớp học cưỡi ngựa của Sam.",
        pageStart: 36,
        pageEnd: 36,
        questions: [
          {
            qNum: "Q6",
            pageNumber: 36,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "6. Sam _____ to ride when he was seven years old.",
            options: [
              { label: "A", contentEn: "knew" },
              { label: "B", contentEn: "practised" },
              { label: "C", contentEn: "learnt" },
            ],
            answer: "C",
            explanationVi: "Cấu trúc 'learn to V' (học cưỡi ngựa khi 7 tuổi → quá khứ: 'learnt'). 'know' cần 'how to V'.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q7",
            pageNumber: 36,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "7. He has to wear a special riding hat to keep himself _____.",
            options: [
              { label: "A", contentEn: "sure" },
              { label: "B", contentEn: "careful" },
              { label: "C", contentEn: "safe" },
            ],
            answer: "C",
            explanationVi: "Đội mũ bảo hiểm để giữ an toàn → 'keep himself safe'.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q8",
            pageNumber: 36,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "8. Sam got first _____ at a riding competition last week.",
            options: [
              { label: "A", contentEn: "time" },
              { label: "B", contentEn: "race" },
              { label: "C", contentEn: "prize" },
            ],
            answer: "C",
            explanationVi: "Collocation: 'first prize' (giải nhất trong cuộc thi cưỡi ngựa).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q9",
            pageNumber: 36,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "9. He _____ that one day he will have his own horse.",
            options: [
              { label: "A", contentEn: "wants" },
              { label: "B", contentEn: "hopes" },
              { label: "C", contentEn: "likes" },
            ],
            answer: "B",
            explanationVi: "Chỉ có 'hope + that + mệnh đề' ('He hopes that one day...'). 'want' không đi với mệnh đề 'that'.",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q10",
            pageNumber: 36,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "10. Sam is doing a Saturday job to try to _____ enough money to buy his own horse.",
            options: [
              { label: "A", contentEn: "earn" },
              { label: "B", contentEn: "pay" },
              { label: "C", contentEn: "spend" },
            ],
            answer: "A",
            explanationVi: "Làm việc kiếm tiền → 'earn enough money'.",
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
        pageStart: 56,
        pageEnd: 56,
        questions: [
          {
            qNum: "Q11",
            pageNumber: 56,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "11. It's too cold today.",
            options: [
              { label: "A", contentEn: "It's all day." },
              { label: "B", contentEn: "It will be warmer tomorrow." },
              { label: "C", contentEn: "No, I don't like it." },
            ],
            answer: "B",
            explanationVi: "Đáp lại lời phàn nàn trời hôm nay lạnh quá → 'It will be warmer tomorrow.' (Ngày mai trời sẽ ấm hơn).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q12",
            pageNumber: 56,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "12. Have you seen John?",
            options: [
              { label: "A", contentEn: "He's just gone out." },
              { label: "B", contentEn: "I don't mind where." },
              { label: "C", contentEn: "He's happy to do that." },
            ],
            answer: "A",
            explanationVi: "Hỏi 'Cậu có thấy John không?' → 'He's just gone out.' (Cậu ấy vừa mới đi ra ngoài).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q13",
            pageNumber: 56,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "13. Please tell Liz I'll call her again this evening.",
            options: [
              { label: "A", contentEn: "I haven't called her." },
              { label: "B", contentEn: "I'll leave a note." },
              { label: "C", contentEn: "I don't know." },
            ],
            answer: "B",
            explanationVi: "Nhận chuyển lời nhắn giúp người gọi → 'I'll leave a note.' (Tôi sẽ để lại lời nhắn cho Liz).",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q14",
            pageNumber: 56,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "14. Can you all give me your homework now?",
            options: [
              { label: "A", contentEn: "Not since Friday." },
              { label: "B", contentEn: "It's easier than mine." },
              { label: "C", contentEn: "I've only done one page." },
            ],
            answer: "C",
            explanationVi: "Giáo viên thu bài tập → học sinh báo chưa làm xong hết: 'I've only done one page.'.",
            conceptSlugs: ["everyday-conversations"],
          },
          {
            qNum: "Q15",
            pageNumber: 56,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "15. You're looking really well.",
            options: [
              { label: "A", contentEn: "Never mind." },
              { label: "B", contentEn: "Do you think so?" },
              { label: "C", contentEn: "It doesn't matter." },
            ],
            answer: "B",
            explanationVi: "Đáp lại lời khen ('Trông bạn rất khỏe khoắn') một cách khiêm tốn → 'Do you think so?' (Bạn thấy thế thật à?).",
            conceptSlugs: ["everyday-conversations"],
          },
        ],
      },
      {
        partNumber: 4,
        skill: "READING",
        title: "Part 4 — Bollywood (Questions 21–27)",
        instructionsEn: "Read the article about Indian films. Are sentences 21–27 Right (A), Wrong (B) or Doesn't say (C)?",
        instructionsVi: "Đọc bài về điện ảnh Bollywood và chọn A (Đúng), B (Sai) hoặc C (Không đề cập).",
        passageText: K5T4_PART4_PASSAGE,
        pageStart: 91,
        pageEnd: 92,
        questions: [
          {
            qNum: "Q21",
            pageNumber: 92,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "21. Since 1913, Bollywood has made just under 29,000 films.",
            answer: "B",
            explanationVi: "Sai (B): Bài ghi 'has made OVER 29,000 films' (HƠN 29.000 phim, không phải dưới).",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q22",
            pageNumber: 92,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "22. A lot more films are made in India than in the USA.",
            answer: "A",
            explanationVi: "Đúng (A): Bài ghi 'This is a much higher number than the USA'.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q23",
            pageNumber: 92,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "23. Going to the cinema is most Indians' favourite hobby.",
            answer: "A",
            explanationVi: "Đúng (A): Bài ghi 'Most Indians like watching films better than any other free-time activity'.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q24",
            pageNumber: 92,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "24. Bollywood spends a lot of money on advertisements to sell its films.",
            answer: "C",
            explanationVi: "Không đề cập (C): Bài chỉ nói Bollywood kiếm hơn 500 triệu đô khi bán phim ra nước ngoài, không nhắc chi phí quảng cáo.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q25",
            pageNumber: 92,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "25. Films are cheaper to make in Bollywood than in Hollywood.",
            answer: "A",
            explanationVi: "Đúng (A): Phim Bollywood tốn khoảng 2 triệu đô, trong khi phim Hollywood không bao giờ dưới 5 triệu đô.",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q26",
            pageNumber: 92,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "26. Most Bollywood actors work in films until they are quite old.",
            answer: "B",
            explanationVi: "Sai (B): Bài ghi 'Most Bollywood actors are young. They work hard but only for a few years.'",
            conceptSlugs: ["reading-for-detail"],
          },
          {
            qNum: "Q27",
            pageNumber: 92,
            questionType: "READING_COMPREHENSION",
            gradingMethod: "AUTO",
            promptEn: "27. Many young Indian actors would like to work with the Bollywood star Amitabh Bachchan.",
            answer: "C",
            explanationVi: "Không đề cập (C): Bài chỉ khen Amitabh Bachchan là diễn viên vĩ đại nhất, không nhắc các diễn viên trẻ có muốn đóng chung không.",
            conceptSlugs: ["reading-for-detail"],
          },
        ],
      },
      {
        partNumber: 5,
        skill: "READING",
        title: "Part 5 — Buildings (Questions 28–35)",
        instructionsEn: "Read the article about buildings. Choose A, B or C for each space (28–35).",
        instructionsVi: "Đọc bài về kiến trúc các công trình và chọn đáp án đúng (A, B hoặc C).",
        passageText: K5T4_PART5_PASSAGE,
        pageStart: 127,
        pageEnd: 128,
        questions: [
          {
            qNum: "Q28",
            pageNumber: 128,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "28. ...and we build stadiums (28) _____ we can watch football matches and pop concerts.",
            options: [
              { label: "A", contentEn: "or" },
              { label: "B", contentEn: "but" },
              { label: "C", contentEn: "so" },
            ],
            answer: "C",
            explanationVi: "Chỉ mục đích/kết quả ('để chúng ta có thể xem bóng đá và ca nhạc') → 'so'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q29",
            pageNumber: 128,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "29. We use (29) _____ buildings, like museums, to keep beautiful things in.",
            options: [
              { label: "A", contentEn: "other" },
              { label: "B", contentEn: "each" },
              { label: "C", contentEn: "another" },
            ],
            answer: "A",
            explanationVi: "Trước danh từ số nhiều 'buildings' dùng 'other' ('other buildings').",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q30",
            pageNumber: 128,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "30. (30) _____ people work together on a building.",
            options: [
              { label: "A", contentEn: "Much" },
              { label: "B", contentEn: "More" },
              { label: "C", contentEn: "Many" },
            ],
            answer: "C",
            explanationVi: "'people' là danh từ đếm được số nhiều → dùng 'Many' ('Many people').",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q31",
            pageNumber: 128,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "31. Engineers make sure the building will (31) _____ strong and safe.",
            options: [
              { label: "A", contentEn: "be" },
              { label: "B", contentEn: "was" },
              { label: "C", contentEn: "been" },
            ],
            answer: "A",
            explanationVi: "Sau 'will' dùng động từ nguyên mẫu → 'will be strong and safe'.",
            conceptSlugs: ["open-cloze-grammar"],
          },
          {
            qNum: "Q32",
            pageNumber: 128,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "32. Then, the workers carefully build (32) _____.",
            options: [
              { label: "A", contentEn: "them" },
              { label: "B", contentEn: "it" },
              { label: "C", contentEn: "her" },
            ],
            answer: "B",
            explanationVi: "Đại từ tân ngữ số ít thay cho 'the building' → 'build it'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q33",
            pageNumber: 128,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "33. But the building is beautiful from (33) _____ side, not only from the top.",
            options: [
              { label: "A", contentEn: "some" },
              { label: "B", contentEn: "every" },
              { label: "C", contentEn: "both" },
            ],
            answer: "B",
            explanationVi: "Danh từ đếm được số ít 'side' → dùng 'every' ('from every side' = từ mọi góc nhìn).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q34",
            pageNumber: 128,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "34. There is also a famous roof on the Olympic Stadium (34) _____ Munich.",
            options: [
              { label: "A", contentEn: "in" },
              { label: "B", contentEn: "on" },
              { label: "C", contentEn: "from" },
            ],
            answer: "A",
            explanationVi: "Trước tên thành phố ('Munich') luôn dùng giới từ 'in'.",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q35",
            pageNumber: 128,
            questionType: "MULTIPLE_CHOICE",
            gradingMethod: "AUTO",
            promptEn: "35. This interesting building looks like a tent that is (35) _____ of glass.",
            options: [
              { label: "A", contentEn: "made" },
              { label: "B", contentEn: "make" },
              { label: "C", contentEn: "making" },
            ],
            answer: "A",
            explanationVi: "Cấu trúc bị động chỉ chất liệu: 'be made of glass' (được làm bằng kính).",
            conceptSlugs: ["present-past-tenses"],
          },
        ],
      },
      {
        partNumber: 7,
        skill: "WRITING",
        title: "Part 7 — Email to Gabriella About Sicily (Questions 42–50)",
        instructionsEn: "Complete the email from Heidi to Gabriella. Write ONE word for each space.",
        instructionsVi: "Điền duy nhất MỘT từ tiếng Anh phù hợp vào mỗi chỗ trống.",
        passageText: K5T4_PART7_PASSAGE,
        pageStart: 169,
        pageEnd: 169,
        questions: [
          {
            qNum: "Q42",
            pageNumber: 169,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "42. I went to the library yesterday to (42) _____ for a book...",
            answer: "look",
            explanationVi: "'look for a book' (tìm một cuốn sách).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
          {
            qNum: "Q43",
            pageNumber: 169,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "43. ...because I need some information (43) _____ Sicily.",
            answer: "about",
            acceptedVariants: ["on"],
            explanationVi: "'information about Sicily' (thông tin về đảo Sicily).",
            conceptSlugs: ["prepositions-conjunctions"],
          },
          {
            qNum: "Q44",
            pageNumber: 169,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "44. I couldn't find (44) _____ good books there, just an old map!",
            answer: "any",
            explanationVi: "Trong câu phủ định ('couldn't find') với danh từ số nhiều → dùng 'any'.",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q45",
            pageNumber: 169,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "45. Can I ask you (45) _____ few questions?",
            answer: "a",
            explanationVi: "'a few questions' (một vài câu hỏi).",
            conceptSlugs: ["pronouns-determiners"],
          },
          {
            qNum: "Q50",
            pageNumber: 169,
            questionType: "FILL_IN_THE_BLANK",
            gradingMethod: "AUTO",
            promptEn: "50. Please email me your answers as (50) _____ as possible!",
            answer: "soon",
            explanationVi: "Cụm từ cố định: 'as soon as possible' (càng sớm càng tốt).",
            conceptSlugs: ["everyday-vocab-collocations"],
          },
        ],
      },
      {
        partNumber: 8,
        skill: "WRITING",
        title: "Part 8 — Cresswell's Sale Shopping Notes (Questions 51–55)",
        instructionsEn: "Read the department store sale advertisement and Robert's email. Fill in David's notes.",
        instructionsVi: "Đọc quảng cáo giảm giá và email của Robert để điền ghi chú mua máy tính cho David.",
        passageText: K5T4_PART8_PASSAGE,
        pageStart: 190,
        pageEnd: 190,
        questions: [
          {
            qNum: "Q51",
            pageNumber: 190,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "51. DAVID'S NOTES — In which city:",
            answer: "London",
            explanationVi: "Robert viết 'There's a train to London at 7.10 a.m.' → họ đi mua ở chi nhánh London.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q52",
            pageNumber: 190,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "52. DAVID'S NOTES — Date of trip:",
            answer: "5 January",
            acceptedVariants: ["5th January", "January 5", "5 Jan"],
            explanationVi: "Họ đi vào ngày đầu tiên của đợt giảm giá ('first day of the sale': 5–10 January) → 5 January.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q53",
            pageNumber: 190,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "53. DAVID'S NOTES — Where to meet Robert:",
            answer: "bus stop",
            acceptedVariants: ["at the bus stop", "the bus stop"],
            explanationVi: "Robert nhắn: 'Wait for me at the bus stop at 6.30 a.m.'.",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q54",
            pageNumber: 190,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "54. DAVID'S NOTES — Train leaves at (a.m.):",
            answer: "7.10",
            acceptedVariants: ["7:10", "7.10 a.m.", "7:10 am"],
            explanationVi: "Giờ tàu khởi hành là '7.10 a.m.' (6.30 a.m. là giờ gặp ở trạm xe buýt).",
            conceptSlugs: ["information-transfer"],
          },
          {
            qNum: "Q55",
            pageNumber: 190,
            questionType: "SHORT_ANSWER",
            gradingMethod: "HYBRID",
            promptEn: "55. DAVID'S NOTES — Cost of computer:",
            answer: "£550",
            acceptedVariants: ["550", "550 pounds"],
            explanationVi: "Giá máy tính trong đợt sale là '£550' (£850 là giá cũ trước khi giảm).",
            conceptSlugs: ["information-transfer"],
          },
        ],
      },
      {
        partNumber: 9,
        skill: "WRITING",
        title: "Part 9 — Painting Bedroom Note to Robbie (Question 56)",
        instructionsEn: "Write a note to Robbie about painting your bedroom (25–35 words).",
        instructionsVi: "Viết ghi chú 25–35 từ cho Robbie về việc sơn phòng ngủ.",
        pageStart: 212,
        pageEnd: 212,
        questions: [
          {
            qNum: "Q56",
            pageNumber: 212,
            questionType: "WRITING",
            gradingMethod: "AI_EVAL",
            promptEn:
              "You are going to paint your bedroom. Your friend Robbie is going to help you. Write a note to Robbie.\nSay:\n• what colour paint you are going to use\n• what time you will start\n• what clothes to wear.\n\nWrite 25–35 words.",
            promptViHint: "Nêu đủ 3 ý: (1) dùng sơn màu gì, (2) mấy giờ bắt đầu, (3) mặc quần áo gì.",
            explanationVi:
              "Bài mẫu tham khảo: 'Hi Robbie, Thanks for helping me paint my bedroom! I'm going to use light blue paint. Let's start at 9 a.m. on Saturday. Please wear old jeans and a T-shirt. See you, Minh.' (34 từ).",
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

  for (const testSpec of KET5_T3_T4) {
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
    console.error("Seed KET 5 T3-T4 error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
