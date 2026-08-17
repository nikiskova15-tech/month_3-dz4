

const phoneInput = document.querySelector('#phone_input');
const phoneButton = document.querySelector('#phone_button');
const phoneResult  = document.querySelector('#phone_result');

const regExp = /^\+996 [2975]\d{2} \d{2}-\d{2}-\d{2}$/;

phoneButton.onclick = () => {
    if (regExp.test(phoneInput.value)) {
        phoneResult.innerHTML = 'OK';
        phoneResult.style.color = 'green';
    } else {
        phoneResult.innerHTML = 'Error';
        phoneResult.style.color = 'red';
    }
}

// TAB SLIDER

const tabContentBlocks = document.querySelectorAll('.tab_content_block');
const tabContentItems = document.querySelectorAll('.tab_content_item');
const tabsParent = document.querySelector('.tab_content_items');

const hideTabContent = () => {
    tabContentBlocks.forEach( (block) => {
        block.style.display = 'none';
    })
    tabContentItems.forEach( ( item ) => {
        item.classList.remove('tab_content_item_active');
    })
}

const showTabContent = (i = 0) => {
    tabContentBlocks[i].style.display = 'block';
    tabContentItems[i].classList.add('tab_content_item_active');
}

hideTabContent();
showTabContent();

let tabI = 0;

tabsParent.onclick = (event) => {
    if (event.target.classList.contains('tab_content_item')) {
        tabContentItems.forEach((tab, tabIndex) => {
            if(tab === event.target) {
                tabI = tabIndex;
                hideTabContent();
                showTabContent(tabIndex);
            }
        })
    }
}

const interval = setInterval( () => {
    hideTabContent();

    tabI++
    if(tabI === tabContentItems.length){
        tabI = 0
    }

    showTabContent(tabI);
}, 4000)

