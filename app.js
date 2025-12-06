const seasons = {
    winter: {
        title: "Зимние месяцы",
        months: ["Декабрь", "Январь", "Февраль"]
    },
    spring: {
        title: "Весенние месяцы",
        months: ["Март", "Апрель", "Май"]
    },
    summer: {
        title: "Летние месяцы",
        months: ["Июнь", "Июль", "Август"]
    },
    autumn: {
        title: "Осенние месяцы",
        months: ["Сентябрь", "Октябрь", "Ноябрь"]
    }
};


const buttons = document.querySelectorAll('.btn');
const seasonTitle = document.getElementById('season-title');
const monthsContainer = document.getElementById('months-container');
const body = document.body;


function showSeason(season) {
    seasonTitle.textContent = seasons[season].title;
    body.className = season + '-bg';
    monthsContainer.innerHTML = '';
    seasons[season].months.forEach(monthName => {
        const monthDiv = document.createElement('div');
        monthDiv.className = 'month ' + season;
        monthDiv.textContent = monthName;
        monthsContainer.appendChild(monthDiv);
    });
}


buttons.forEach(button => {
    button.addEventListener('click', function() {
        buttons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        const season = this.classList[1]; 
        showSeason(season);
    });
});


showSeason('winter');