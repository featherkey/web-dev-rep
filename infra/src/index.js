"use strict";
function arrowFn() {
    console.log('arrow');
}
function onMainClick() {
    console.log('мейн');
}
function onCardClick() {
    console.log('кард');
}
function onMaxBtnClick() {
    console.log('макс');
    arrowFn();
}
function onHseClick() {
    const HSE = document.querySelector('#Hse');
    if (HSE) {
        HSE.style.color = "red";
    }
}
document.querySelector('.main')?.addEventListener('click', onMainClick);
document.querySelector('#btnMax')?.addEventListener('click', onMaxBtnClick);
document.querySelector('#Hse')?.addEventListener('click', onHseClick);
//# sourceMappingURL=index.js.map