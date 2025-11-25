document.addEventListener('DOMContentLoaded', () => {
	/*Start DOM Content Loaded*/
    new Swiper('.reviews',{
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        breakpoints: {
            300: {
                slidesPerView: 1,
                spaceBetween: 20,
                speed: 500,
                autoHeight: true,
                loop: true,
            },
            992: {
                slidesPerView: 2,
                spaceBetween: 40,
                speed: 600,
                loop: true,
            }
        }
    });

    // toggle nav

    let hamburger = document.querySelector('.hamburger');
    let nav = document.querySelector('.header-action-main');

    hamburger.addEventListener('click',function () {
        this.classList.toggle('active')
        nav.classList.toggle('active')
        document.body.classList.toggle('noscroll')
    })

    // scroll to section
    const links = document.querySelectorAll(".link");

    for (const link of links) {
        link.addEventListener("click", clickHandler);
    }

    function clickHandler(e) {
        e.preventDefault();
        const href = this.getAttribute("href");
        const offsetTop = document.querySelector(href).offsetTop;

        scroll({
            top: offsetTop,
            behavior: "smooth"
        });
    }

    // send form
    let form = document.querySelector('.main-form')
    let success = document.querySelector('.success-message')
    form.addEventListener('submit',function (event){
        event.preventDefault()

        // change text
        this.querySelector('.button').innerText = 'Sending...'

        // get data
        let data = new FormData(form);


        let http = new XMLHttpRequest();
        let url = '/send.php';
        let params = data;
        http.open('POST', url, true);
        http.onreadystatechange = () => {
            //Call a function when the state changes.
            if(http.readyState == 4 && http.status == 200) {
                this.querySelector('.button').innerText = 'Send Message'
                this.reset()

                success.style.display = 'flex'

                setTimeout(() => {
                    success.style.display = 'none'
                },4000)
            }
        }

        http.send(params);

    })

	/*End DOM Content Loaded*/
});


// modal load
function modalInit(){
    MicroModal.init({
        onClose: modal => console.info(`${modal.id} is hidden`), // [2]
        disableScroll: true,
        disableFocus: true,
        awaitOpenAnimation: true,
        awaitCloseAnimation: true,
    });
}

function loadModal(e) {
    let id = e.getAttribute('data-id')

    let domain = window.location.origin
    let url = domain + '/wp-admin/admin-ajax.php'

    let xhr = new XMLHttpRequest()
    xhr.open('POST', url, true)
    xhr.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded;')
    xhr.send('action=loadModal&id=' + id)
    xhr.onload = () => {
        if (xhr.status === 200) {
            // init modal
            modalInit()
            //inner iframe
            document.querySelector('.modal__container').innerHTML = xhr.responseText
            // open modal
            MicroModal.show('modal-global')

        }
    };
}




