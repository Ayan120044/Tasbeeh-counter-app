const dhikrSec=document.getElementById('dhikr');
const repDhikreng=document.querySelector('#dhikrContainer p');
const repDhikrarb=document.querySelector('#dhikrContainer h1');
const mainOuterdiv=document.getElementById('container');
// replace dhikr
dhikrSec.addEventListener('change',() =>{
    repDhikrarb.textContent=dhikrSec.options[dhikrSec.selectedIndex].text;
    repDhikreng.textContent=dhikrSec.value;
});
//counter button
const counterbtn=document.getElementById('countbtn');
const displayCount=document.querySelector('#countContainer h1');
let count=0;
counterbtn.addEventListener('click',() => {
    count++;
    displayCount.textContent=count;
});
//reset button
const resetbtn=document.getElementById('reset');
resetbtn.addEventListener("click",() => {
    // count=0;
    // displayCount.textContent=count;
        const div=document.createElement('div');
        div.id='warningBox';
        const h2=document.createElement('h2');
        h2.textContent='⚠️ Warning:';
        const sec1=document.createElement('section');
        sec1.id='main1';
        const p=document.createElement('p');
        p.textContent='Resetting will permanently delete all your current data. This action is irreversible. Proceed with caution.'
        const sec2=document.createElement('section');
        sec2.className='warbtnSec';
        const rbtn=document.createElement('div');
        rbtn.textContent='Reset';
        rbtn.className='warbtn';
        rbtn.id='resetall';
        const cbtn=document.createElement('div');
        cbtn.textContent='Cancel';
        cbtn.className='warbtn';
        cbtn.id='cancel';
        //append
        sec1.appendChild(p);
        sec2.appendChild(rbtn);
        sec2.appendChild(cbtn);
        // outer div
        div.appendChild(h2);
        div.appendChild(sec1);
        div.appendChild(sec2);
        //append in body
        mainOuterdiv.remove();
        document.body.appendChild(div);
        // reset in warning box
        rbtn.addEventListener('click',() => {
            location.reload();
        });
        cbtn.addEventListener('click', () => {
            div.remove();
            document.body.appendChild(mainOuterdiv);
        });
});
const themebtn =document.getElementById("theme");
        themebtn.addEventListener('click',() => {
            const isDark = document.body.classList.contains('dark-mode');
            themebtn.innerHTML = isDark ? '<i class="fa-regular fa-sun"></i>Theme' : '<i class="fa-regular fa-moon"></i>Theme';
            // themebtn.innerHTML='<i class="fa-regular fa-sun"></i>Theme'
            document.body.classList.toggle('dark-mode');
            // mainOuterdiv.classList.toggle('dark-con');
        });