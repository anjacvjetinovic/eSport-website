function trackVisit(page) {
    let visits = JSON.parse(sessionStorage.getItem('pageVisits')) || {};
  
    visits[page] = (visits[page] || 0) + 1;
  
    sessionStorage.setItem('pageVisits', JSON.stringify(visits));
  }
  
  function displayPopularLinks() {
    let visits = JSON.parse(sessionStorage.getItem('pageVisits')) || {};
  
    let sortedPages = Object.entries(visits)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3);
  
    let popularLinksList = document.getElementById('popular-links');
  
    if (!popularLinksList) return;
  
    popularLinksList.innerHTML = '';
  
    sortedPages.forEach(([page, count]) => {
        let pageName = page.replace(/\.html$/, ''); 
        
        if (pageName === 'index') {
            pageName = 'početna';
        }
  
        let li = document.createElement('li');
        let a = document.createElement('a');
        a.href = page;
        a.textContent = `${pageName}`;
        li.appendChild(a);
        popularLinksList.appendChild(li);
    });
  }
  
  document.addEventListener("DOMContentLoaded", displayPopularLinks);
  
  