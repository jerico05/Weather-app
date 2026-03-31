export default function weatherInfos({weather}) {
    return(
        <>
            <div className="card-infos">
                <div className="card-name">
                    <h3>{weather?.location.name}, <span>{weather?.location.country}</span></h3>
                </div>
                <div className="card-boxs">
                    <div className="icon">
                        <img src={`http:${weather?.current.condition.icon}`} alt={weather?.current.condition.text} />
                    </div>
                    <div className="card-temp">
                        <h5>Temperature (C°)</h5>
                        <p>{weather?.current.condition.text}</p>
                        <span>{weather?.current.temp_c}°C</span>
                    </div>
                   
                </div>
                 <div className="card-map">
                        <iframe src={`https://www.google.com/maps?q=${weather?.location.name}&output=embed`}
                        width="400" 
                        height="300" 
                        style={{ border: 0 }}
                        loading="lazy" 
                        referrerpolicy="no-referrer-when-downgrade"></iframe>
                    </div>
            </div>
        </>
    )
}