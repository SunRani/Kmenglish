window.KmLessons = window.KmLessons || {};

window.KmLessonData = {
    id: "numbers",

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
            },
            {
                type: "number-image-matching",
                weight: 2,
                settings: {}
            },
            {
                type: "number-typing",
                weight: 2,
                settings: {
                    direction: "random"
                }
            }
        ]
    },

    vocabulary: [
        {
            id: "number-one",
            english: "One",
            khmer: "មួយ",
            number: 1,
            image: "../../images/numbers/1-apple.png"
        },
        {
            id: "number-two",
            english: "Two",
            khmer: "ពីរ",
            number: 2,
            image: "../../images/numbers/2-oranges.png"
        },
        {
            id: "number-three",
            english: "Three",
            khmer: "បី",
            number: 3,
            image: "../../images/numbers/3-pencils.png"
        },
        {
            id: "number-four",
            english: "Four",
            khmer: "បួន",
            number: 4,
            image: "../../images/numbers/4-bananas.png"
        },
        {
            id: "number-five",
            english: "Five",
            khmer: "ប្រាំ",
            number: 5,
            image: "../../images/numbers/5-cows.png"
        },
        {
            id: "numbers-six",
            number: "6",
            english: "Six",
            khmer: "ប្រាំមួយ",
            pronunciation: "/sɪks/",
            category: "Numbers",
            image: "../../images/numbers/6-pigs.png"
        },
        {
            id: "numbers-seven",
            number: "7",
            english: "Seven",
            khmer: "ប្រាំពីរ",
            pronunciation: "/ˈsevən/",
            category: "Numbers",
            image: "../../images/numbers/7-footballs.png"
        },
        {
            id: "numbers-eight",
            number: "8",
            english: "Eight",
            khmer: "ប្រាំបី",
            pronunciation: "/eɪt/",
            category: "Numbers",
            image: "../../images/numbers/8-motorbikes.png"
        },
        {
            id: "numbers-nine",
            number: "9",
            english: "Nine",
            khmer: "ប្រាំបួន",
            pronunciation: "/naɪn/",
            category: "Numbers",
            image: "../../images/numbers/9-pens.png"
        },
        {
            id: "numbers-ten",
            number: "10",
            english: "Ten",
            khmer: "ដប់",
            pronunciation: "/ten/",
            category: "Numbers",
            image: "../../images/numbers/10-books.png"
        },
      /*  {
            id: "numbers-eleven",
            numeral: "11",
            english: "Eleven",
            khmer: "ដប់មួយ",
            pronunciation: "/ɪˈlevən/",
            category: "Numbers"
        },
        {
            id: "numbers-twelve",
            numeral: "12",
            english: "Twelve",
            khmer: "ដប់ពីរ",
            pronunciation: "/twelv/",
            category: "Numbers"
        },
        {
            id: "numbers-thirteen",
            numeral: "13",
            english: "Thirteen",
            khmer: "ដប់បី",
            pronunciation: "/ˌθɜːrˈtiːn/",
            category: "Numbers"
        },
        {
            id: "numbers-fourteen",
            numeral: "14",
            english: "Fourteen",
            khmer: "ដប់បួន",
            pronunciation: "/ˌfɔːrˈtiːn/",
            category: "Numbers"
        },
        {
            id: "numbers-fifteen",
            numeral: "15",
            english: "Fifteen",
            khmer: "ដប់ប្រាំ",
            pronunciation: "/ˌfɪfˈtiːn/",
            category: "Numbers"
        },
        {
            id: "numbers-sixteen",
            numeral: "16",
            english: "Sixteen",
            khmer: "ដប់ប្រាំមួយ",
            pronunciation: "/ˌsɪkˈstiːn/",
            category: "Numbers"
        },
        {
            id: "numbers-seventeen",
            numeral: "17",
            english: "Seventeen",
            khmer: "ដប់ប្រាំពីរ",
            pronunciation: "/ˌsevənˈtiːn/",
            category: "Numbers"
        },
        {
            id: "numbers-eighteen",
            numeral: "18",
            english: "Eighteen",
            khmer: "ដប់ប្រាំបី",
            pronunciation: "/ˌeɪˈtiːn/",
            category: "Numbers"
        },
        {
            id: "numbers-nineteen",
            numeral: "19",
            english: "Nineteen",
            khmer: "ដប់ប្រាំបួន",
            pronunciation: "/ˌnaɪnˈtiːn/",
            category: "Numbers"
        },
        {
            id: "numbers-twenty",
            numeral: "20",
            english: "Twenty",
            khmer: "ម្ភៃ",
            pronunciation: "/ˈtwenti/",
            category: "Numbers"
        } */
    ]
};

window.KmLessons[window.KmLessonData.id] =
    window.KmLessonData;
