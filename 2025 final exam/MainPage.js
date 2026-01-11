// פונקציה להגרלת תמונה רנדומלית
function getRandomImage() {
    const images = ['chuckNorris1.jpeg', 'chuckNorris2.jpeg', 'chuckNorris3.jpeg'];
    const randomIndex = Math.floor(Math.random() * images.length);
    return images[randomIndex];
}

// כשנטען הדף
window.onload = function() {
    const chuckImage = document.getElementById('chuckImage');
    chuckImage.src = getRandomImage();
}

let data = JSON.parse(movies);

// פונקציה לציור טבלה לפי מערך סרטים
function drawTable(moviesArray) {
    let table = '<table border="1" cellpadding="5" cellspacing="0">';
    table += '<tr><th>Title</th><th>Year</th><th>Role</th></tr>';
  
    let isEven = false;
    moviesArray.forEach(movie => {
        table += `<tr class="${isEven ? 'even' : 'odd'}">
                     <td>${movie.title}</td>
                     <td>${movie.year}</td>
                     <td>${movie.role}</td>
                  </tr>`;
        isEven = !isEven;
    });
  
    table += '</table>';
    document.getElementById('moviesTable').innerHTML = table;
}

// רענון ראשוני של כל הסרטים
drawTable(data.movies);

// טיפול בלחיצה על כפתור הסינון
document.getElementById('filterBtn').addEventListener('click', function() {
    const input = document.getElementById('filterInput').value.trim();
  
    // בדיקה שהקלט הוא שנה חוקית (4 ספרות)
    if (!/^\d{4}$/.test(input)) {
        alert('שגיאה: יש להכניס מספר של 4 ספרות המייצג שנה (למשל 1984)');
        return;
    }
  
    const year = parseInt(input, 10);

    // סינון הסרטים
    const filteredMovies = data.movies.filter(movie => movie.year >= year);

    // ציור הטבלה החדשה
    drawTable(filteredMovies);
});
