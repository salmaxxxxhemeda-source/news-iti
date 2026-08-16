import { displayNews, renderUI, isArabic, getNews } from './latest-news.js'



const API_KEY = 'zof9YfvPBwqxZuxm5xq3-WMyC-uSETnovJpCg3KjjrvT2ZSg';

const searchEndPoint= 'https://api.currentsapi.services/v1/search?'
const newsContainer = document.querySelector('#mn')

let options = {
    page_number: 3,
    page_size: 10,
    keywords: "technology",
    language: "ar",
}

// function getNews() {
//     fetch(
//     `${searchEndPoint}?keywords=${options.keywords}&language=${options.language}&page_number=${options.page_number}&page_size=${options.page_size}`,
//      {
//     method: "GET",
//   headers: { Authorization: "Bearer " + API_KEY }
// })
//   .then((res) => res.json())
//   .then((data) => {
//     console.log(data)
//     // displayNews(data.news)
//   }

// );
// }
getNews(searchEndPoint, options)