let list = document.querySelectorAll('.list .item');

list.forEach(item => {
    item.addEventListener('click', function(event){

        if(event.target.classList.contains('add')){

            let itemNew = item.cloneNode(true);
            let checkIsset = false;

            let listCart = document.querySelectorAll('.cart .item');

            listCart.forEach(cart => {
                if(cart.getAttribute('data-key') == itemNew.getAttribute('data-key')){
                    
                    checkIsset = true;

                    // animation effect
                    cart.classList.add('danger');
                    setTimeout(() => {
                        cart.classList.remove('danger');
                    }, 500);
                }
            });

            if(checkIsset === false){

                // add remove button functionality
                let removeBtn = itemNew.querySelector('.remove');
                removeBtn.addEventListener('click', function(){
                    itemNew.remove();
                });

                document.querySelector('.listCart').appendChild(itemNew);
            }
        }
    });
});