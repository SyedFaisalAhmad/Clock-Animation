
        setInterval(() => {
            let hh = document.getElementById('hh');
            let mm = document.getElementById('mm');
            let ss = document.getElementById('ss');
            let hr_dot = document.getElementById('hr_dot');
            let min_dot = document.getElementById('min_dot');
            let sec_dot = document.getElementById('sec_dot');
            let hr_hand = document.getElementById('hr_hand');
            let min_hand = document.getElementById('min_hand');
            let sec_hand = document.getElementById('sec_hand');

            let date = new Date();
            let h = date.getHours();
            let m = date.getMinutes();
            let s = date.getSeconds();

            // Circular progress math (Circumference)
            // Hour circle radius 110: 2 * PI * 110 = 690
            hh.style.strokeDashoffset = 690 - (690 * h) / 12;
            // Minute circle radius 160: 2 * PI * 160 = 1005
            mm.style.strokeDashoffset = 1005 - (1005 * m) / 60;
            // Second circle radius 210: 2 * PI * 210 = 1320
            ss.style.strokeDashoffset = 1320 - (1320 * s) / 60;

            // Dot rotation
            hr_dot.style.transform = `rotate(${h * 30}deg)`;
            min_dot.style.transform = `rotate(${m * 6}deg)`;
            sec_dot.style.transform = `rotate(${s * 6}deg)`;

            // Hands rotation
            hr_hand.style.transform = `rotate(${h * 30}deg)`;
            min_hand.style.transform = `rotate(${m * 6}deg)`;
            sec_hand.style.transform = `rotate(${s * 6}deg)`;
        }, 1000);
    