function home(){
    const content = document.getElementById('content');

    const h1 = document.createElement('h1');
    h1.textContent = 'Restaurant';
    content.append(h1);

    const h2 = document.createElement('h2');
    h2.textContent = 'This is a restaurant home page';
    content.append(h2);

    // const ul = document.createElement('ul');
    // const li1 = document.createElement('li');
    // const li2 = document.createElement('li');
    // const li3 = document.createElement('li');
    // li1.textContent = 'Strogonoff';
    // li2.textContent = 'Parmegianna';
    // li3.textContent = 'Fish and chips';
    // ul.append(li1);
    // ul.append(li2);
    // ul.append(li3);
    // content.append(ul);
}

export default home

