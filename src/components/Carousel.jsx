export const Carousel = () => {
  return (
    <>
      {/* Carousel avec images bootstrap */}
      <div id="carouselExample" class="carousel slide">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src="https://imgs.search.brave.com/nnSfCtcPwMnS7d_HTJn55r_ln2uLMc7rWp4NxAIKVcA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/Z2FtZWFjdHVhbGl0/eS5jb20vd3AtY29u/dGVudC91cGxvYWRz/LzIwMjIvMTAvc2ln/bmFsaXMtc29sdWNl/LWd1aWRlLXdhbGt0/aHJvdWdoLXB1enps/ZS0zNi0xMDI0eDU3/Ni5qcGc" className="d-block w-100" style={{ height: 500, objectFit: "cover" }} />
          </div>
          <div className="carousel-item">
            <img src="https://imgs.search.brave.com/uip06ILwQtlK01he1hUM4Vq1_Shs8_PeXOn9YRFlp8M/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9mci53/ZWIuaW1nNS5hY3N0/YS5uZXQvY180MDBf/MjI1L21lZGlhcy9u/bWVkaWEvMTkvMDEv/ODkvODQvMjA2NTM5/MTIuanBn" className="d-block w-100" alt="..." style={{ height: 500, objectFit: "cover" }} />
          </div>
          <div className="carousel-item">
            <img src="https://imgs.search.brave.com/zcvFMdFLi938pwvzcpkCu76v8fFLlblW4rUqkFBgfW0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjIw/NzI1MzU4NC9mci9w/aG90by9taWdub25z/LWNoYXRvbnMtbWFp/bmUtY29vbi1wb3Nh/bnQtZW5zZW1ibGUt/c3VyLXVuZS1jb3V2/ZXJ0dXJlLWRvdWNl/LndlYnA_YT0xJmI9/MSZzPTYxMng2MTIm/dz0wJms9MjAmYz0w/X05QV2lWNWZHdmhu/MHJ3THBHRWdKZEFl/a3REd1lFOTBtNW5P/MlZHdG13PQ" className="d-block w-100" alt="..." style={{ height: 500, objectFit: "cover" }} />
          </div>
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </>
  )
}

