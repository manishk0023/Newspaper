import React, { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

export default function Navabr() {
  const [q, setQ] = useState("");
  let [language, setLanguage] = useState("")
  let [searchParams] = useSearchParams()

  useEffect(() => {
    setQ(searchParams.get("q") ?? "All");
    setLanguage(searchParams.get("language") ?? "hi")
  }, [searchParams])



  return (  
    
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
        <div className="container-fluid">
          <Link className="navbar-brand" to={`/?q=All&language=${language}`}>News Paper</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link active" aria-current="page" to={`/?q=crime&langauge=${language}`}>Crime</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to={`/?q=sports&langauge=${language}`}>Sports</Link>
              </li>
              <li><Link className='nav-link' to={`/?=LifeStyle&language=${language}`}>LifeStyle</Link></li>
              <li><Link className='nav-link' to={`/?=Sports&language=${language}`}>Sports</Link></li>
              <li><Link className='nav-link' to={`/?=World&language=${language}`}>World</Link></li>
              <li><Link className='nav-link' to={`/?=Whether&language=${language}`}>Whether</Link></li>
              <li><Link className='nav-link' to={`/?=Science&language=${language}`}>Science</Link></li>

              <li className="nav-item dropdown">
                <Link className="nav-link dropdown-toggle" to={'/'} role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Other
                </Link>
                <ul className='dropdown-menu'>
                  <li><Link className='drompdown-item' to={`/?q=Entertainment&language=${language}`}>Entertainment</Link></li>
                  <li><Link className='drompdown-item' to={`/?q=Education&language=${language}`}>Education</Link></li>
                  <li><Link className='drompdown-item' to={`/?q=world&langauge=${language}`}>World</Link></li>
                  <li><Link className='drompdown-item' to={`/?q=Jokes&langauge=${language}`}>Jokes</Link></li>

                </ul>
              </li>

              <li className="nav-item dropdown">
              <Link className="nav-link dropdown-toggle" to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                Language
              </Link>
              <ul className='dropdown-menu'>
                <li><Link className='drompdown-item' to={`/?q=${q}&langauge=${language}=hi`}>Hindi</Link></li>
                <li><Link className='drompdown-item' to={`/?q=${q}&langauge=${language}=eng`}>English</Link></li>
              </ul>
              </li>
              
            </ul>
            <form class="d-flex" role="search">
              <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
              <button class="btn btn-outline-success" type="submit">Search</button>
            </form>
          </div>
        </div>
      </nav>
  )
}
