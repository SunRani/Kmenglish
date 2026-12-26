window.KmLessons = window.KmLessons || {};

window.KmLessonData = {
    id: "greetings",
    quizCount: 10,
    passingScore: 8,

    vocabulary: [

        {
        id: "greetings-hello",    
        english: "Hello",
        khmer: "សួស្តី",
        pronunciation: "/həˈloʊ/",
        category: "Greetings"
    },

    {
        id: "greetings-good-morning",
        english: "Good morning",
        khmer: "អរុណសួស្តី",
        pronunciation: "/ɡʊd ˈmɔːrnɪŋ/",
        category: "Greetings"
    },

    {
        id: "greetings-good-afternoon",
        english: "Good afternoon",
        khmer: "សួស្តីនៅពេលរសៀល",
        pronunciation: "/ɡʊd ˌæftərˈnuːn/",
        category: "Greetings"
    },

    {
        id: "greetings-good-evening",
        english: "Good evening",
        khmer: "សួស្តីនៅពេលល្ងាច",
        pronunciation: "/ɡʊd ˈiːvnɪŋ/",
        category: "Greetings"
    },

    {
        id: "greetings-how-are-you",
        english: "How are you",
        khmer: "តើអ្នកសុខសប្បាយជាទេ",
        pronunciation: "/haʊ ɑːr juː/",
        category: "Basic Conversations"
    },

    {
        id: "greetings-im-fine",
        english: "I'm fine, thank you",
        khmer: "ខ្ញុំសុខសប្បាយទេ អរគុណ",
        pronunciation: "/aɪm faɪn θæŋk juː/",
        category: "Basic Conversations"
    },

    {
        id: "greetings-what's-your-name",
        english: "What's your name",
        khmer: "តើអ្នកឈ្មោះអ្វី",
        pronunciation: "/wʌts jɔːr neɪm/",
        category: "Introductions"
    },

    {
        id: "greetings-my-name-is",
        english: "My name is",
        khmer: "ខ្ញុំឈ្មោះ",
        pronunciation: "/maɪ neɪm ɪz/",
        category: "Introductions"
    },

    {
        id: "greetings-nice-to-meet-you",
        english: "Nice to meet you",
        khmer: "រីករាយដែលបានស្គាល់អ្នក",
        pronunciation: "/naɪs tə miːt juː/",
        category: "Introductions"
    },

    {
        id: "greetings-where-are-you-from",
        english: "Where are you from",
        khmer: "តើអ្នកមកពីណា",
        pronunciation: "/wer ɑːr juː frʌm/",
        category: "Introductions"
    },

    {
        id: "greetings-thank-you-",
        english: "Thank you",
        khmer: "អរគុណ",
        pronunciation: "/θæŋk juː/",
        category: "Polite Expressions"
    },

    {
        id: "greetings-goodbye",
        english: "Goodbye",
        khmer: "លាហើយ",
        acceptedEnglish: [
            "Goodbye",
            "Bye",
            "See you"
        ],
        pronunciation: "/ɡʊdˈbaɪ/",
        category: "Farewells"
    }

    ]
};

// Add this lesson to the shared registry.
window.KmLessons[window.KmLessonData.id] =
    window.KmLessonData;
