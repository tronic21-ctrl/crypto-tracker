function KartuCrypto({ nama, simbol, harga}) {
    return (
        <div className="kartu">
            <h3>{nama}</h3>
            <p className="simbol">{simbol}</p>
            <p className="harga">${harga}</p>
        </div>
    )
}

export default KartuCrypto