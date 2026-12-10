import React, { useEffect, useState } from 'react'
import NewsItem from '../Component/NewsItem';

export default function Home() {
  const [article, setArticles] = useState([]);
  const [totalResults, setTotalResults] = useState(0)

  async function GetApi() {
     let respone = await fetch
     (`import.data news api key`)
    respone = await respone.json()
    console.log(respone)
    if (respone.status === "ok") {
      setArticles(respone.articles)
      setTotalResults(respone.totalResults)}   
    
  }
  useEffect(() => { 
    GetApi()
  }, [])
  return (
    <>
      <div className='container-fluid'>
        <div className='row'>
          {
            article.map((item, index) => {
              return <NewsItem key={index}
                source={item.source.name}
                title={item.title}
                description={item.description}
                url={item.url}
                pic={item.urlToImage}
                data={item.publishedAt}
              ></NewsItem>
            })

          }
        </div>
      </div>

    </>
  )
}
