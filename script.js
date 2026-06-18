document.addEventListener("DOMContentLoaded", function () {
    console.log("JavaScript is working");
    const collageButton = document.getElementById("collageButton");
    const collagePage = document.getElementById("collagePage");
    const giftButton = document.getElementById("giftButton");
    const nextButton = document.getElementById("nextButton");
    const storyButton = document.getElementById("storyButton");
    const galleryButton = document.getElementById("galleryButton");
    const quizNextButton = document.getElementById("quizNextButton");
    const likesButton = document.getElementById("likesButton");
    const letterButton = document.getElementById("letterButton");

    const yesButton = document.getElementById("yesButton");
    const noButton = document.getElementById("noButton");
    const sureNoButton = document.getElementById("sureNoButton");
    const thinkAgainButton = document.getElementById("thinkAgainButton");

    const page1 = document.getElementById("page1");
    const page2 = document.getElementById("page2");
    const page3 = document.getElementById("page3");
    const page4 = document.getElementById("page4");
    const page5 = document.getElementById("page5");
    const page6 = document.getElementById("page6");
    const page7 = document.getElementById("page7");
    const page8 = document.getElementById("page8");

    const yesPage = document.getElementById("yesPage");
    const noPage = document.getElementById("noPage");
    const respectPage = document.getElementById("respectPage");

    const typedLetter = document.getElementById("typedLetter");

    function goToPage(currentPage, nextPage) {
        currentPage.classList.add("hide");

        setTimeout(function () {
            currentPage.classList.remove("active");
            currentPage.classList.remove("hide");

            nextPage.classList.add("active");
            nextPage.classList.add("show");

            setTimeout(function () {
                nextPage.classList.remove("show");
            }, 800);
        }, 600);
    }

    function typeLetter() {
        const message = `Dear Aanya,

Happy 19th Birthday Aanyaaa❤️

I made this little surprise (even in fever 😛) because I wanted to give you something that feels personal, not just something bought from a shop.

You have this way of making things feel lighter, happier, and somehow more special. Your smile, your vibe, your little reactions — all of it is honestly really cute.

I hope this made you smile even a little. And now... there is one thing i mean many things i want to tell you, 
So when i first met you i remember the date and month but i'll tell you the month only so it was may of 2022 normal day at coaching wheni got to know about you joining us 
honestly i was not happy or sad because i never saw you as someone who i wanted to know about but when you came on the first day 
i really hated you 😂😭 sorry uske lia but as time passed by i started to feel something different for you when you started to show me your
different side i just loved it everythig was going normal i was attracted to you more and more but then a your Ex bf now or say vo BKL came beteween us 
maybe i dont know i felt different but i ignored that feeling i just saw you as a friend then now we lost contact for almost 1 and a halg year
i really missed you alot..... i wished i was little more generous with you more soft kind, but then i got your snapchat id that day was the best day 
or the best thing ever happend finally after 1 year this time i did'nt planned anything to impress you or something but i just felt different for you always
aanya ab y feelings veeling pta nhi bss ab jo bhi hai hamse nhi hoti khtm nhi krna hame or please atleast 1 chance to ham bhi deserve krte hai yrr 🥺 pakka jo tum bologi wasie rhege
nhi horha hamse khtm sach m bahut tryy kia nhi hota tum block na krdo is darr s zada bol bhi nhi pate pta nhi kyu horha y sb bss rona ajata hai jb tum kuch bura boldeti ho 
kuch nhi krpate.....`;

        let index = 0;
        typedLetter.textContent = "";
        letterButton.style.display = "none";
letterButton.style.opacity = "1";
letterButton.style.visibility = "visible";

        function type() {
            if (index < message.length) {
                typedLetter.textContent += message.charAt(index);
                index++;
                setTimeout(type, 25);
            } else {
    letterButton.style.display = "inline-block";
    letterButton.style.opacity = "1";
    letterButton.style.visibility = "visible";
}
        }

        type();
    }

    giftButton.onclick = function () {
        goToPage(page1, page2);
    };

    nextButton.onclick = function () {
        goToPage(page2, page3);
    };

    storyButton.onclick = function () {
        goToPage(page3, page4);
    };

    galleryButton.onclick = function () {
    goToPage(page4, collagePage);
   };
    collageButton.onclick = function () {
    goToPage(collagePage, page5);
   };

    const quizButtons = document.querySelectorAll(".quiz-btn");
    const quizResult = document.getElementById("quizResult");

    quizButtons.forEach(function(button){
        button.onclick = function(){
            quizResult.innerText = "Correct answer: all of them. Obviously 😂❤️";
            quizNextButton.style.display = "inline-block";
        };
    });

    quizNextButton.onclick = function () {
        goToPage(page5, page6);
    };

    likesButton.onclick = function () {
        goToPage(page6, page7);

        setTimeout(function(){
            typeLetter();
        }, 700);
    };

    letterButton.onclick = function () {
        goToPage(page7, page8);
    };

    yesButton.onclick = function () {
    goToPage(page8, yesPage);
};

let noMoveCount = 0;

function jumpNoButton() {
    const padding = 20;

    const buttonWidth = noButton.offsetWidth;
    const buttonHeight = noButton.offsetHeight;

    const card = page8.getBoundingClientRect();

    let minX = card.left + padding;
    let maxX = card.right - buttonWidth - padding;

    let minY = card.top + padding;
    let maxY = card.bottom - buttonHeight - padding;

    // Extra safety for small mobile screens
    minX = Math.max(minX, padding);
    maxX = Math.min(maxX, window.innerWidth - buttonWidth - padding);

    minY = Math.max(minY, padding);
    maxY = Math.min(maxY, window.innerHeight - buttonHeight - padding);

    // If space is too small, keep it in center-safe area
    if (maxX <= minX) {
        minX = padding;
        maxX = window.innerWidth - buttonWidth - padding;
    }

    if (maxY <= minY) {
        minY = padding;
        maxY = window.innerHeight - buttonHeight - padding;
    }

    const randomX = Math.floor(Math.random() * (maxX - minX)) + minX;
    const randomY = Math.floor(Math.random() * (maxY - minY)) + minY;

    noButton.style.position = "fixed";
    noButton.style.left = randomX + "px";
    noButton.style.top = randomY + "px";

    noMoveCount++;
}

// Laptop hover
noButton.addEventListener("pointerenter", function () {
    jumpNoButton();
});

// Phone tap / laptop click attempt
noButton.addEventListener("pointerdown", function (event) {
    event.preventDefault();
    event.stopPropagation();
    jumpNoButton();
});
thinkAgainButton.onclick = function () {
    noMoveCount = 0;
    noButton.innerText = "No 🙈";
    noButton.style.position = "absolute";
    noButton.style.left = "55%";
    noButton.style.top = "0";
    goToPage(noPage, page8);
};
sureNoButton.onclick = function () {
    goToPage(noPage, respectPage);
};
});