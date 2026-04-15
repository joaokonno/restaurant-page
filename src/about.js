function about(){
    const content = document.getElementById('content');
    const h1 = document.createElement('h1');
    h1.textContent = 'Restaurant';
    content.append(h1);

    const h2 = document.createElement('h2');
    h2.textContent = 'About';
    content.append(h2);

    const p = document.createElement('p');
    p.textContent = 'This is a restaurante that was created by some old guy in the past';
    content.append(p);    
}

export default about