  const img = document.querySelectorAll('.player>img')
        const pcimg = document.getElementById('pcimg')
        const myh1 = document.querySelector('h1')

        let clientScore = 0
        let pcScore = 0



        img.forEach((val, i) => {

            val.addEventListener('click', () => {
                let temp = val.getAttribute('data-name')
                console.log(temp);



                img.forEach((item, index) => {
                    if (i != index) {

                        item.style.scale = '.2'

                    }

                })

                setTimeout(() => {
                    img.forEach((val) => val.style.scale = '1')


                    let x = Math.floor(Math.random() * 3)
                    pcimg.src = img[x].src
                    let pcName = img[x].getAttribute('data-name')

                    switch (true) {
                        case temp == 'rock' && pcName == 'rock': myh1.innerText = 'draw'; break
                        case temp == 'paper' && pcName == 'paper': myh1.innerText = 'draw'; break
                        case temp == 'scissors' && pcName == 'scissors': myh1.innerText = 'draw'; break
                        case temp == 'scissors' && pcName == 'paper': myh1.innerText = 'client win'; clientScore++; break
                        case temp == 'scissors' && pcName == 'rock': myh1.innerText = 'pc win'; pcScore++; break
                        case temp == 'paper' && pcName == 'rock': myh1.innerText = 'client win'; clientScore++; break
                        case temp == 'rock' && pcName == 'paper': myh1.innerText = 'pc win'; pcScore++; break
                        case temp == 'paper' && pcName == 'scissors': myh1.innerText = 'pc win'; pcScore++; break
                        case temp == 'rock' && pcName == 'scissors': myh1.innerText = 'client win'; clientScore++; break




                    }
                    document.getElementById('pc').innerText = pcScore
                    document.getElementById('client').innerText = clientScore
                    if (clientScore >= 3) {
                        alert('client won!')
                        location.reload()
                    }
                    if (pcScore >= 3) {
                        alert('pc won!')
                        location.reload()
                    }

                }, 1000);

            })
        })