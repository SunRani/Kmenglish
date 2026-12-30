window.KmLessonData = {
    id: "family",

    quiz: {
        questionCount: 10,
        passingScore: 8,

        activities: [
            {
                type: "multiple-choice",
                weight: 1,
                settings: {
                    direction: "english-to-khmer"
                }
            },
            {
                type: "typing",
                weight: 1,
                settings: {
                    direction: "random"
                }
}
        ]
    },

    vocabulary: [

        {
            id: "family-mother",
            english: "Mother",
            khmer: "ម្តាយ/ម៉ាក់",
            acceptedKhmer: [
                "ម៉ាក់",
                "ម្តាយ", 
            ],
            pronunciation: "/ˈmʌðər/",
            category: "Immediate Family/សមាជិកគ្រួសារជិតស្និទ្ធ"
        },

        {
            id: "family-father",
            english: "Father",
            khmer: "ឪពុក/ប៉ា",
            acceptedKhmer: [
                "ឪពុក",
                "ប៉ា", 
            ],
            pronunciation: "/ˈfɑːðər/",
            category: "Immediate Family/សមាជិកគ្រួសារជិតស្និទ្ធ"
        },

        {
            id: "family-parents",
            english: "Parents",
            khmer: "ឪពុកម្តាយ",
            acceptedKhmer: [
                "ឪពុកម្តាយ",
                "ឪបុកម្ដាយ", 
            ],
            pronunciation: "/ˈperənts/",
            category: "Immediate Family/សមាជិកគ្រួសារជិតស្និទ្ធ"
        },

        {
            id: "family-son",
            english: "Son",
            khmer: "កូនប្រុស",
            pronunciation: "/sʌn/",
            category: "Immediate Family/សមាជិកគ្រួសារជិតស្និទ្ធ"
        },

        {
            id: "family-daughter",
            english: "Daughter",
            khmer: "កូនស្រី",
            pronunciation: "/ˈdɔːtər/",
            category: "Immediate Family/សមាជិកគ្រួសារជិតស្និទ្ធ"
        },

        {
            id: "family-brother",
            english: "Brother",
            khmer: "បងប្រុស / ប្អូនប្រុស",
            acceptedKhmer: [
                "បងប្រុស",
                "ប្អូនប្រុស"
            ],
            pronunciation: "/ˈbrʌðər/",
            category: "Siblings/បងប្អូន"
        },

        {
            id: "family-sister",
            english: "Sister",
            khmer: "បងស្រី / ប្អូនស្រី",
            acceptedKhmer: [
                "បងស្រី",
                "ប្អូនស្រី"
            ],
            pronunciation: "/ˈsɪstər/",
            category: "Siblings/បងប្អូន"
        },

        {
            id: "family-grandma",
            english: "Grandma",
            khmer: "យាយ",
            acceptedKhmer: [
                "យាយ",
                "ជីដូន"
            ],
            pronunciation: "/ˈɡrænˌmʌðər/",
            category: "Extended Family/គ្រួសារពង្រីក"
        },

        {
            id: "family-grandpa",
            english: "Grandpa",
            khmer: "លោកតា",
            acceptedKhmer: [
                "លោកតា",
                "ជីតា"
            ],
            pronunciation: "/ˈɡrænˌfɑːðər/",
            category: "Extended Family/គ្រួសារពង្រីក"
        },

        {
            id: "family-aunt",
            english: "Aunt",
            khmer: "មីង / អ៊ំស្រី",
            acceptedKhmer: [
                "មីង",
                "អ៊ំស្រី"
            ],
            pronunciation: "/ænt/",
            category: "Extended Family/គ្រួសារពង្រីក"
        },

        {
            id: "family-uncle",
            english: "Uncle",
            khmer: "ពូ / អ៊ំប្រុស",
            acceptedKhmer: [
                "ពូ",
                "អ៊ំប្រុស"
            ],
            pronunciation: "/ˈʌŋkəl/",
            category: "Extended Family/គ្រួសារពង្រីក"
        },

        {
            id: "family-cousin",
            english: "Cousin",
            khmer: "បងប្អូនជីដូនមួយ",
            acceptedKhmer: [
                "បងប្អូនជីដូនមួយ",
                "ជីដូនមួយ"
            ],
            pronunciation: "/ˈkʌzən/",
            category: "Extended Family/គ្រួសារពង្រីក"
        }

    ]
};

window.KmLessons[window.KmLessonData.id] =
    window.KmLessonData;
