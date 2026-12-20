function Profile({name, role, src, age, isPresent, insta, twitter, linkedin, para}) {
  return (
    <div className="main-div">

      <div className="img-div">
        <img src={src} 
        alt="logo-img" 
        className="img"/>
      </div>

      <div className="h1-div">
        <h2 className="name">{name}</h2>
      </div>

      <div>
        <h3 className="age">{age}</h3>
      </div>

      <div className="h2-div">
        <h3 className="role">{role}</h3>
      </div>

      <div className="para-div">
        <p>{para}</p>
      </div>

      { isPresent  ? <p>Is Available</p> : <p>Is not Available</p> }

      <div className="footer-div">
        <ul className="ul-tag">
          <li><a href={twitter} target="_blank" rel="noopener noreferrer" className="t">Twitter</a></li>
          <li><a href={insta} target="_blank" rel="noopener noreferrer" className="i"> Instagram</a></li>
          <li><a href={linkedin} target="_blank" rel="noopener noreferrer" className="l">LinkedIn</a></li>
        </ul>
      </div>

    </div>
  )
}

export default Profile;