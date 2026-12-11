// გააგზავენეთ მოთხოვნა მოცემულ API-ზე async / await ხერხის გამოყენებით და მონაცემები წიგნების შესახებ დააrender ეთ HTML-ში.
const cont = document.getElementById("cont")
const getapidata = async () => {
    const api = await
    fetch("https://greenlitbooks.com/api/v1/books")
    const data = await api.json()
    console.log(data)

    data.books.map((el) => {
        cont.innerHTML += `
        <div>
            <h1>${el.title}</h1>
            <h2>aouthor: ${el.author}</h2>
        </div>`
    })
}
getapidata()