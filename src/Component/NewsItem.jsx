import React from 'react'

export default function NewsItem(props) {
  return (
    <>
    <div className='col-sm-6 col-lg-3 col-md-4'>

    <div className="card h-100 shadow border-0 rounded-4 overflow-hidden" >

  <img src={props.pic} class="card-img-top" alt={props.title} style={{ height: "100px" , objectFit: "cover"}}/>

  <div className="card-body d-flex flex-column">

    <span className="card-body' d-flex flex-column">{props.source}</span>
    <h6 className='text-secondary mb-2'>
      <i className='bi bi-person-circlce'></i> {props.autho}
    </h6>
    <p className='text-muted small mb-2'> 
      <i className='bi bi-calendar3'></i>{props.date}
    </p>
    <h5 className="card-title fw-bold"> {props.title} </h5>
    <a href={props.url}
    target='_blank'
    rel='noopener noreferrer'
    className='btn btn-primary rounded-pill mt-auto'>
      Visit Here<i className='bi bi-arrow-right'></i>
    </a>
  </div>
</div>
</div>
    </>
  )
}
