const API_KEY = 'zof9YfvPBwqxZuxm5xq3-WMyC-uSETnovJpCg3KjjrvT2ZSg';
const latestNewsEndPoint= 'https://api.currentsapi.services/v1/latest-news?language=ar';
const searchEndPoint= 'https://api.currentsapi.services/v1/search?keywords=technology&language=en&page_number=1&page_size=5'
const newsContainer = document.querySelector('#mn')





// console.log({...options});

// export function getNews(endPoint, params={}) {
// fetch(endPoint, {
//     ...params,
//     headers: { "Authorization": "Bearer " + API_KEY }
// })
//   .then((res) => res.json())
//   .then((data) => {
//     console.log(data)
//     console.log(endPoint)
//     displayNews(data.news)
//   }

// );
// }
// test the async/await function + try/catch
// export async function getNews(endPoint, params={}) {
//     const res = await fetch(endPoint, {
//         ...params,
//         headers: { "Authorization": "Bearer " + API_KEY }
//     })
//     const data = await res.json()
//     console.log(data)
//     console.log(endPoint)
//     console.log(data)
//     console.log(endPoint)
//     displayNews(data.news)
// }

// test the async/await function + try/catch
export async function getNews(endPoint, params={}) {
    try {
        const res = await fetch(endPoint, {
            ...params,
            headers: { "Authorization": "Bearer " + API_KEY }
        })
        const data = await res.json()
        console.log(data)
        console.log(endPoint)
        console.log(data)
        console.log(endPoint)
        displayNews(data.news)
    } catch (error) {
        console.log(error);
    }
}






getNews(latestNewsEndPoint)

export const displayNews = (news) => {
    // console.log(news);
news = news.filter((item) => 
    {
        return isArabic(item.title)

    }

)
       news.forEach((item) => {
        // console.log(item);
        renderUI(item)

    })
}

export const renderUI = (newItem) => {
    const articleCard = document.createElement('article')
    articleCard.classList.add('art__card')
    articleCard.id = 'art__card' + newItem.id
    // console.log(articleCard.id);
    articleCard.innerHTML = `
        <section class="img__cont">
        </section>
        </section>
                <section class="text__cont">
                    <h3 class="art__title">${newItem.title}</h3>
                    <p class="art__desc">${newItem.description}</p>

                    <div class="btns__cont">
                    <button class="art__btn">
                        <a href="${newItem.url}">Read More</a>
                    </button>
                    <p class="category">${newItem.category}</p>
                    </div>
        </section>
    `
// console.log(newItem.published.slice(0,10));
    
    newsContainer.appendChild(articleCard)
    const imgCont = articleCard.querySelector('.img__cont')
    // console.log(imgCont);
    imgCont.style.backgroundImage = `${newItem.image}`?`url(${newItem.image})`:`url('/images/Techifly_logo_org.jpeg')` 
    imgCont.style.backgroundSize = 'cover'  
    imgCont.style.backgroundPosition = 'center'
    imgCont.style.backgroundRepeat = 'no-repeat'

}

// check title Arabic language using regex
export const isArabic = (text) => /[\u0600-\u06FF]/.test(text);
