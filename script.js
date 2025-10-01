const mainDiv=document.getElementById('main')
const cityName=document.getElementById('city')
const button=document.getElementById('btn')
button.addEventListener("click",fetchData)
cityName.addEventListener('input',fetchData)

function fetchData(){
    const url=`https://api.openweathermap.org/data/2.5/weather?q=${cityName.value},India&APPID=6c54374034a8115513128cc2e27c5727`
    fetch(url)
    .then((res)=>res.json())
    .then ((data)=>displayData(data))
    .catch((err) =>{console.log(err)})
}
fetchData()
function displayData(data){

        mainDiv.textContent="";
        const weatherDiv=document.createElement('div')
        const CountryName=document.createElement('h1')
        CountryName.textContent=data.name
        weatherDiv.appendChild(CountryName)
        mainDiv.appendChild(weatherDiv)
    }




// fetch(`https://api.openweathermap.org/data/2.5/weather?q=delhi,India&APPID=6c54374034a8115513128cc2e27c5727`)
// .then((res)=> res.json())
// .then((data)=>console.log(data))
// .catch((err)=>console.log(err))




// const mainDiv = document.getElementById('main');
// const cityName = document.getElementById('city');

// cityName.addEventListener('input', fetchData);

// function fetchData() {
//     const city = cityName.value.trim();
//     if (city === '') return; // Avoid empty queries

//     const url = `https://api.openweathermap.org/data/2.5/weather?q=${city},India&APPID=6c54374034a8115513128cc2e27c5727&units=metric`; // Added units=metric

//     fetch(url)
//         .then((res) => {
//             if (!res.ok) {
//                 throw new Error("City not found");
//             }
//             return res.json();
//         })
//         .then((data) => displayData(data))
//         .catch((err) => {
//             console.error(err);
//             mainDiv.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
//         });
// }

// function displayData(data) {
//     // Clear previous data
//     mainDiv.innerHTML = '';

//     const weatherDiv = document.createElement('div');

//     const city = document.createElement('h2');
//     city.textContent = `City: ${data.name}`;

//     const temp = document.createElement('p');
//     temp.textContent = `Temperature: ${data.main.temp} °C`;

//     const description = document.createElement('p');
//     description.textContent = `Weather: ${data.weather[0].description}`;

//     const humidity = document.createElement('p');
//     humidity.textContent = `Humidity: ${data.main.humidity}%`;

//     const wind = document.createElement('p');
//     wind.textContent = `Wind Speed: ${data.wind.speed} m/s`;

//     weatherDiv.appendChild(city);
//     weatherDiv.appendChild(temp);
//     weatherDiv.appendChild(description);
//     weatherDiv.appendChild(humidity);
//     weatherDiv.appendChild(wind);
//     mainDiv.appendChild(weatherDiv);
// }