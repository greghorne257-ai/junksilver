function toggleInfo() {
    const info = document.getElementById('weightInfo');
    if (info.style.display === 'none' || info.style.display === '') {
        info.style.display = 'block';
    } else {
        info.style.display = 'none';
    }
}

// Email
function openGmail() {
    const userName = document.getElementById('userName')?.value.trim() || 'Anonymous';

    const spot = document.getElementById('spot').value || '0.00';

    let emailBody = `Junk Silver Calculation\n\n`;
    emailBody += `Spot Price: $${spot}\n`;
    emailBody += `Date: ${new Date().toLocaleDateString()}\n\n`;

    emailBody += `Quantity | Sub Total | Description\n`;
    emailBody += `-------- | ---------- | ------------------------\n`;

    const coins = [
        {num: 1, desc: "Morgan Dollar Minted 1878-1904, 1921 - 0.77344 oz"},
        {num: 2, desc: "Peace Dollar 1921-1928, 1934-1935 - 0.7734 oz"},
        {num: 3, desc: "Barber Half Dollar : 1892-1915 - 0.3575 oz"},
        {num: 4, desc: "Walking Liberty Half Dollar 1916-1947 - 0.3575 oz"},         
        {num: 5, desc: "Franklin Half Dollar : 1948-1963 - 0.3575 oz"},
        {num: 6, desc: "Kennedy Half Dollar   1964 - 0.3575 oz"},
        {num: 7, desc: "Kennedy Half Dollar  1965-1970 - .1479 oz"},
        {num: 8, desc: "Barber Quarter : 1892-1915 - .17875 oz"},
        {num: 9, desc: "Standing Liberty Quarter 1916-1930 - .17875 oz"},
        {num: 10, desc: "Washington Quarter 1932, 1934-1964 - .17875 oz"},
        {num: 11, desc: "Seated Liberty Dime 1836-1891 - .0723 oz"},
        {num: 12, desc: "Barber Dime 1892-1916 - .0715 oz"},
        {num: 13, desc: "Mercury Dime 1916-1945 - .0715 oz"},
        {num: 14, desc: "Roosevelt Dime 1946-1964 - .0715 oz"},
        {num: 15, desc: "War Nickel 1942-1945 - .056 oz"},
        {num: 16, desc: "1 oz Coin or Bar - 1 oz"},
        {num: 17, desc: "Eisenhower Dollar (40% silver 1971-1976) - 0.316 oz"}
    ];

    coins.forEach(coin => {
        const qty = parseInt(document.getElementById('no' + coin.num).value) || 0;
        if (qty > 0) {
            const subTotal = document.getElementById('result' + coin.num).value || '$0.00';
            emailBody += `${qty}        | ${subTotal}     | ${coin.desc}\n`;
        }
    });

    emailBody += `\nGrand Total: ${document.getElementById('tot').value || '$0.00'}\n\n`;
    emailBody += `Sent by: ${userName}\n`;
    emailBody += `From the Junk Silver Calculator`;

    const subject = `Junk Silver Calculation - ${new Date().toLocaleDateString()} - Spot $${spot}`;

    const mailtoLink = `https://mail.google.com/mail/u/0/?view=cm&fs=1&to=&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(emailBody)}`;

    window.open(mailtoLink, '_blank');
}

// End Email

function toggleEmailInfo() {
    const info = document.getElementById('emailInfo');
    if (info.style.display === 'none' || info.style.display === '') {
        info.style.display = 'block';
    } else {
        info.style.display = 'none';
    }
}

function calculateMelt(coinNum, silverContent) {
    let quantityId = "no" + coinNum;
    let resultId = "result" + coinNum;

    let quantity = parseFloat(document.getElementById(quantityId).value) || 0;
    let spot = parseFloat(document.getElementById("spot").value) || 0;
    let meltValue = silverContent * quantity * spot;

   document.getElementById(resultId).value = formatMoney(meltValue);
    functiontot();
}


function formatMoney(value) {
    let num = parseFloat(value) || 0;
    return '$' + num.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/*
	Morgan Dollar Minted 1878-1904, 1921 
	*/
function myFunction1() {
    calculateMelt(1, 0.77344);  // Morgan Dollar - 0.7735 oz silver
}


function calculateDealerOffer1() {  // Changed name
    let quantity = parseFloat(document.getElementById("no1").value) || 0;
    let multiplier = parseFloat(document.getElementById("multiplier1").value) || 0;
    let faceValue = 1.00;  // $1.00 for dollar coin

    let dealerTotal = quantity * faceValue * multiplier;
    document.getElementById("dealerOffer1").value = formatMoney(dealerTotal);
}

function myFunction2() {
    calculateMelt(2, 0.77344);  // Peace Dollar
}

function myFunction3() {
    calculateMelt(3, 0.3575);   // Barber Half
}

function myFunction4() {
    calculateMelt(4, 0.3575);   // Walking Liberty Half
}

function myFunction5() {
    calculateMelt(5, 0.3575);   // Franklin Half
}

function myFunction6() {
    calculateMelt(6, 0.3575);   // Kennedy Half 1965-1970
}

function myFunction7() {
    calculateMelt(7, 0.1479);   // Kennedy Half 1964
}

function myFunction8() {
    calculateMelt(8, 0.17875);   // Barber Quarter
}

function myFunction9() {
    calculateMelt(9, 0.17875);   // Standing Liberty Quarter
}

function myFunction10() {
    calculateMelt(10, 0.17875);  // Washington Quarter
}

function myFunction11() {
    calculateMelt(11, 0.0723);  // Seated Liberty Dime
}

function myFunction12() {
    calculateMelt(12, 0.0715);  // Barber Dime
}

function myFunction13() {
    calculateMelt(13, 0.0715);  // Mercury Dime
}

function myFunction14() {
    calculateMelt(14, 0.0715);  // Roosevelt Dime
}

function myFunction15() {
    calculateMelt(15, 0.056);  // War Nickel
}

function myFunction16() {
    calculateMelt(16, 1);       // 1 oz Coin/Bar
}

function myFunction17() {
    calculateMelt(17, 0.316);  // Eisenhower 40% silver - correct weight
}

	/*
	Peace Dollar 1921-1928, 1934-1935
	*/

function calculateDealerOffer2() {
    let quantity = parseFloat(document.getElementById("no2").value) || 0;
    let multiplier = parseFloat(document.getElementById("multiplier2").value) || 0;
    let faceValue = 1.00;

    let dealerTotal = quantity * faceValue * multiplier;
       document.getElementById("dealerOffer2").value = formatMoney(dealerTotal);
  }

	/*
	Barber Half Dollar : 1892-1915
	*/


function calculateDealerOffer3() {
    let quantity = parseFloat(document.getElementById("no3").value) || 0;
    let multiplier = parseFloat(document.getElementById("multiplier3").value) || 0;
    let faceValue = 0.50;

    let dealerTotal = quantity * faceValue * multiplier;
    document.getElementById("dealerOffer3").value = formatMoney(dealerTotal);
  }

	/*
	Walking Liberty Half Dollar 1916-1947
	*/


function calculateDealerOffer4() {
    let quantity = parseFloat(document.getElementById("no4").value) || 0;
    let multiplier = parseFloat(document.getElementById("multiplier4").value) || 0;
    let faceValue = 0.50;

    let dealerTotal = quantity * faceValue * multiplier;
    document.getElementById("dealerOffer4").value = formatMoney(dealerTotal);
  }

	/*
	Franklin Half Dollar : 1948-1963
	*/

function calculateDealerOffer5() {
    let quantity = parseFloat(document.getElementById("no5").value) || 0;
    let multiplier = parseFloat(document.getElementById("multiplier5").value) || 0;
    let faceValue = 0.50;

    let dealerTotal = quantity * faceValue * multiplier;
    document.getElementById("dealerOffer5").value = formatMoney(dealerTotal);
  }

	/*
	Kennedy Half Dollar  1965-1970
	*/

function calculateDealerOffer6() {
    let quantity = parseFloat(document.getElementById("no6").value) || 0;
    let multiplier = parseFloat(document.getElementById("multiplier6").value) || 0;
    let faceValue = 0.50;

    let dealerTotal = quantity * faceValue * multiplier;
    document.getElementById("dealerOffer6").value = formatMoney(dealerTotal);
  }

	/*
	Kennedy Half Dollar  1964
	*/

function calculateDealerOffer7() {
    let quantity = parseFloat(document.getElementById("no7").value) || 0;
    let multiplier = parseFloat(document.getElementById("multiplier7").value) || 0;
    let faceValue = 0.50;

    let dealerTotal = quantity * faceValue * multiplier;
    document.getElementById("dealerOffer7").value = formatMoney(dealerTotal);
  }

	/*
	Barber Quarter : 1892-1915
	*/


function calculateDealerOffer8() {
    let quantity = parseFloat(document.getElementById("no8").value) || 0;
    let multiplier = parseFloat(document.getElementById("multiplier8").value) || 0;
    let faceValue = 0.25;

    let dealerTotal = quantity * faceValue * multiplier;
    document.getElementById("dealerOffer8").value = formatMoney(dealerTotal);
  }

	/*
	Standing Liberty Quarter 1916-1930
	*/

function calculateDealerOffer9() {
    let quantity = parseFloat(document.getElementById("no9").value) || 0;
    let multiplier = parseFloat(document.getElementById("multiplier9").value) || 0;
    let faceValue = 0.25;

    let dealerTotal = quantity * faceValue * multiplier;
    document.getElementById("dealerOffer9").value = formatMoney(dealerTotal);
  }

	/*
	Washington Quarter 1932, 1934-1964
	*/

function calculateDealerOffer10() {
    let quantity = parseFloat(document.getElementById("no10").value) || 0;
    let multiplier = parseFloat(document.getElementById("multiplier10").value) || 0;
    let faceValue = 0.25;

    let dealerTotal = quantity * faceValue * multiplier;
    document.getElementById("dealerOffer10").value = formatMoney(dealerTotal);
  }

	/*
	Seated Liberty Dime 1836-1891
	*/

function calculateDealerOffer11() {
    let quantity = parseFloat(document.getElementById("no11").value) || 0;
    let multiplier = parseFloat(document.getElementById("multiplier11").value) || 0;
    let faceValue = 0.10;

    let dealerTotal = quantity * faceValue * multiplier;
    document.getElementById("dealerOffer11").value = formatMoney(dealerTotal);
  }

	/*
	Barber Dime 1892-1916
	*/

function calculateDealerOffer12() {
    let quantity = parseFloat(document.getElementById("no12").value) || 0;
    let multiplier = parseFloat(document.getElementById("multiplier12").value) || 0;
    let faceValue = 0.10;

    let dealerTotal = quantity * faceValue * multiplier;
    document.getElementById("dealerOffer12").value = formatMoney(dealerTotal);
}

	/*
	Mercury Dime 1916-1945
	*/

function calculateDealerOffer13() {
    let quantity = parseFloat(document.getElementById("no13").value) || 0;
    let multiplier = parseFloat(document.getElementById("multiplier13").value) || 0;
    let faceValue = 0.10;

    let dealerTotal = quantity * faceValue * multiplier;
    document.getElementById("dealerOffer13").value = formatMoney(dealerTotal);
}

	/*
	Roosevelt Dime 1946-1964
	*/

function calculateDealerOffer14() {
    let quantity = parseFloat(document.getElementById("no14").value) || 0;
    let multiplier = parseFloat(document.getElementById("multiplier14").value) || 0;
    let faceValue = 0.10;

    let dealerTotal = quantity * faceValue * multiplier;
    document.getElementById("dealerOffer14").value = formatMoney(dealerTotal);
}

	/*
	War Nickel 1942-1945
	*/

function calculateDealerOffer15() {
    let quantity = parseFloat(document.getElementById("no15").value) || 0;
    let multiplier = parseFloat(document.getElementById("multiplier15").value) || 0;
    let faceValue = 0.05;

    let dealerTotal = quantity * faceValue * multiplier;
    document.getElementById("dealerOffer15").value = formatMoney(dealerTotal);
  }

	/*
	1 oz Coin or Bar
	*/

function calculateDealerOffer16() {
    let quantity = parseFloat(document.getElementById("no16").value) || 0;
    let multiplier = parseFloat(document.getElementById("multiplier16").value) || 0;
    let faceValue = 1.0;

    let dealerTotal = quantity * faceValue * multiplier;
    document.getElementById("dealerOffer16").value = formatMoney(dealerTotal);
  }

function calculateDealerOffer17() {
    let quantity = parseFloat(document.getElementById("no17").value) || 0;
    let multiplier = parseFloat(document.getElementById("multiplier17").value) || 0;
    let faceValue = 1.0;  // $1 face value

    let dealerTotal = quantity * faceValue * multiplier;
    document.getElementById("dealerOffer17").value = formatMoney(dealerTotal);
}
	/*
	
	*/
function functiontot() {
    let txt1 = document.getElementById("result1").value || "0";
    let txt2 = document.getElementById("result2").value || "0";
    let txt3 = document.getElementById("result3").value || "0";
    let txt4 = document.getElementById("result4").value || "0";
    let txt5 = document.getElementById("result5").value || "0";
    let txt6 = document.getElementById("result6").value || "0";
    let txt7 = document.getElementById("result7").value || "0";
    let txt8 = document.getElementById("result8").value || "0";
    let txt9 = document.getElementById("result9").value || "0";
    let txt10 = document.getElementById("result10").value || "0";
    let txt11 = document.getElementById("result11").value || "0";
    let txt12 = document.getElementById("result12").value || "0";
    let txt13 = document.getElementById("result13").value || "0";
    let txt14 = document.getElementById("result14").value || "0";
    let txt15 = document.getElementById("result15").value || "0";
    let txt16 = document.getElementById("result16").value || "0";
    let txt17 = document.getElementById("result17").value || "0";

    function stripCurrency(str) {
        return parseFloat(str.replace(/[$,]/g, '')) || 0;
    }

    let gtot = stripCurrency(txt1) + stripCurrency(txt2) + stripCurrency(txt3) +
               stripCurrency(txt4) + stripCurrency(txt5) + stripCurrency(txt6) +
               stripCurrency(txt7) + stripCurrency(txt8) + stripCurrency(txt9) +
               stripCurrency(txt10) + stripCurrency(txt11) + stripCurrency(txt12) +
               stripCurrency(txt13) + stripCurrency(txt14) + stripCurrency(txt15) +
               stripCurrency(txt16) + stripCurrency(txt17);

    document.getElementById("tot").value = formatMoney(gtot);
}

function calculateTotalOunces() {
        const weights = [
        0,          // index 0 not used
        0.77344,    // 1: Morgan
        0.77344,    // 2: Peace
        0.3575,     // 3: Barber Half
        0.3575,     // 4: Walking Half
        0.3575,     // 5: Franklin
        0.3575,     // 6: Kennedy 90%
        0.1479,     // 7: Kennedy 40%
        0.17875,    // 8: Barber Quarter
        0.17875,    // 9: Standing Liberty Quarter
        0.17875,    // 10: Washington Quarter
        0.0723,     // 11: Seated Liberty Dime
        0.0715,     // 12: Barber Dime
        0.0715,     // 13: Mercury Dime
        0.0715,     // 14: Roosevelt Dime
        0.056,      // 15: War Nickel
        1.0,        // 16: 1 oz Coin/Bar
        0.316       // 17: Eisenhower 40% silver
    ];
    let totalOunces = 0;

    for (let i = 1; i <= 17; i++) {
        const qty = parseFloat(document.getElementById('no' + i).value) || 0;
        totalOunces += qty * weights[i];
    }

    document.getElementById('totOunces').value = totalOunces.toFixed(4);
}

// Calculate % over spot from Ask Price
function calcPercentFromAsk() {
    // Strip $ and commas from the total
    const totText = document.getElementById("tot").value.replace(/[$,]/g, '');
    const meltTotal = parseFloat(totText) || 0;

    // NEW: Strip $ and commas from AskCost too
    const askText = document.getElementById("AskCost").value.replace(/[$,]/g, '');
    const askCost = parseFloat(askText) || 0;

    if (meltTotal === 0) {
        document.getElementById("askPercent").value = "N/A";
        return;
    }

    const premiumPercent = ((askCost - meltTotal) / meltTotal) * 100;
    document.getElementById("askPercent").value = premiumPercent.toFixed(2);
}

// Calculate Ask Price from desired %
function calcAskFromPercent() {
    // Strip $ and commas from the total
    const totText = document.getElementById("tot").value.replace(/[$,]/g, '');
    const meltTotal = parseFloat(totText) || 0;
    const desiredPercent = parseFloat(document.getElementById("askPercent").value) || 0;

    if (meltTotal === 0) {
        document.getElementById("AskCost").value = "N/A";
        return;
    }

    const askPrice = meltTotal * (1 + desiredPercent / 100);
    document.getElementById("AskCost").value = formatMoney(askPrice);
}

// ********************* Listener ************************************
// Auto-recalculate everything when any quantity or spot price changes
// Listener #1
document.addEventListener('input', function(e) {
    const targetId = e.target.id;

    if (targetId.startsWith('no') || targetId === 'spot') {
        if (targetId.startsWith('no')) {
            const num = targetId.slice(2);
            if (num === '') num = ''; // for the first coin "no" (Morgan)
            window['myFunction' + num]();
            // Update dealer offer if it exists
            if (window['calculateDealerOffer' + num]) {
                window['calculateDealerOffer' + num]();
            }
        }
        if (targetId === 'spot') {
            myFunction1(); myFunction2(); myFunction3(); myFunction4();
            myFunction5(); myFunction6(); myFunction7(); myFunction8();
            myFunction9(); myFunction10(); myFunction11(); myFunction12();
            myFunction13(); myFunction14(); myFunction15(); myFunction16();
            myFunction17();  // ← Add this line
        }
        functiontot();
        calculateTotalOunces(); /* xxxxx */
    }

    if (targetId.startsWith('multiplier')) {
        const num = targetId.slice(10);
        if (window['calculateDealerOffer' + num]) {
            window['calculateDealerOffer' + num]();
        }
    }
});

/* Dead code.
function fetchSpotPrice() {
    // Using a reliable public CORS proxy + the working metals.live endpoint
    const proxyUrl = 'https://cors-anywhere.herokuapp.com/';
    const apiUrl = 'https://api.metals.live/v1/spot';

    fetch(proxyUrl + apiUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            // Silver is usually at index 1 in the array
            const silverData = data[1];
            if (silverData && silverData.silver !== undefined) {
                const spotPricePerOunce = silverData.silver;
                document.getElementById("spot").value = parseFloat(spotPricePerOunce).toFixed(2);
                
                // Auto-update totals after fetching
                document.getElementById("spot").dispatchEvent(new Event('input'));
            } else {
                alert("Silver price not found — data format changed. Try again later.");
            }
        })
        .catch(err => {
            console.error(err);
            alert("Could not fetch spot price — the proxy or API might be temporarily down. Try again in a minute.");
        });
}
*/

/*  Dead code.
function setCurrentSpotPrice() {
    // Current live silver spot price as of December 16, 2025 (mid-$60s range)
    // I've used $64.50 as a solid average from reliable sources today
    const currentSpot = 66.22;

    document.getElementById("spot").value = currentSpot.toFixed(2);
    
    // Auto-update all totals after setting the price
    document.getElementById("spot").dispatchEvent(new Event('input'));
    
    // Optional nice message
  //    alert("Spot price set to today's live 
  // value: $" + currentSpot.toFixed(2) + " 
  // per ounce");
}
*/

/*     Put this back in HTML when you are ready to buy live gold spot porice key.
      <div>
<input type="button" 
       onclick="fetchLiveSpotPrice()" value="Get old Spot or Type in Spot" size="5">
  </div>
*/
function fetchLiveSpotPrice() {
    const apiKey = 'd73c3caa8342b974367e260fabd987f9';  // Your working key
    fetch(`https://api.metalpriceapi.com/v1/latest?api_key=${apiKey}&base=USD&currencies=XAG`)
        .then(response => response.json())
        .then(data => {
            if (data.success && data.rates && data.rates.XAG) {
                const silverPricePerOunce = (1 / data.rates.XAG).toFixed(2);
                document.getElementById("spot").value = silverPricePerOunce;

                // Force recalculation AFTER the value is set
                // Small delay ensures the browser registers the new value
                setTimeout(() => {
                    // Recalculate all melt values
                    myFunction1(); myFunction2(); myFunction3(); myFunction4();
                    myFunction5(); myFunction6(); myFunction7(); myFunction8();
                    myFunction9(); myFunction10(); myFunction11(); myFunction12();
                    myFunction13(); myFunction14(); myFunction15(); myFunction16();

                    // Update dealer offers if multipliers are filled
                    if (window.calculateDealerOffer1) calculateDealerOffer1();
                    if (window.calculateDealerOffer2) calculateDealerOffer2();
                    // ... add the rest if you have them, or skip

                    functiontot();

                    alert(`Live spot fetched: $${silverPricePerOunce}/oz (may have slight delay on free tier)`);
                }, 100);  // 100ms delay is plenty
            } else {
                alert("API error—check response or try later.");
            }
        })
        .catch(err => {
            console.error(err);
            alert("Fetch failed—check internet or API limits.");
        });
}

/* Menu */
const navLinks = document.querySelectorAll('.coin-nav a');

window.addEventListener('scroll', () => {
    let current = '#Home-Page-Top';

    document.querySelectorAll('.coin-group').forEach(section => {
        const sectionTop = section.offsetTop - 100;  // Adjust offset
        const sectionBottom = sectionTop + section.offsetHeight;

        if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
            current = '#' + section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === current);
    });
});

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'  // Nice smooth scroll
    });
}

function scrollToMiddle() {
    document.getElementById('Home-Page-Middle').scrollIntoView({ behavior: 'smooth' });
}

function scrollToBottom() {
    document.getElementById('Home-Page-Bottom').scrollIntoView({ behavior: 'smooth' });
}


function clearAllFields() {
    const fields = ['1','2','3','4','5','6','7','8','9','10','11','12','13','14','15','16'];
    fields.forEach(num => {
        document.getElementById('no' + num).value = '';
        document.getElementById('multiplier' + num).value = '';
    });

    document.getElementById('spot').value = '';
    document.getElementById('AskCost').value = '';
    document.getElementById('askPercent').value = '';

    // Force full recalc to clear results and total
    myFunction1(); myFunction2(); myFunction3(); myFunction4();
    myFunction5(); myFunction6(); myFunction7(); myFunction8();
    myFunction9(); myFunction10(); myFunction11(); myFunction12();
    myFunction13(); myFunction14(); myFunction15(); myFunction16();

    functiontot();
}

function calcGoldBuy() {
    let spotText = document.getElementById('goldSpot').value.replace(/[$,]/g, '');
    const spot = parseFloat(spotText) || 0;
    const ounces = parseFloat(document.getElementById('goldOunces').value) || 1;
    const percent = parseFloat(document.getElementById('goldPercent').value) / 100 || 0;

    const total = (spot * (1 + percent)) * ounces;
    document.getElementById('goldTotal').value = formatMoney(total);
}

function calcGoldSell() {
    let spotText = document.getElementById('goldSpot').value.replace(/[$,]/g, '');
    const spot = parseFloat(spotText) || 0;
    const ounces = parseFloat(document.getElementById('goldOunces').value) || 1;
    const percent = parseFloat(document.getElementById('goldPercent').value) / 100 || 0;

    const total = (spot * (1 - percent)) * ounces;
    document.getElementById('goldTotal').value = formatMoney(total);
}

// Auto-sync main spot fields to GSR fields and calculate on change
// listener # 3

document.addEventListener('input', function(e) {
    if (e.target.id === 'goldSpot' || e.target.id === 'spot' || e.target.id === 'gsrGold' || e.target.id === 'gsrSilver') {
        
        // Sync goldSpot → gsrGold
        const goldValue = document.getElementById('goldSpot').value;
        if (goldValue) {
            document.getElementById('gsrGold').value = goldValue.replace(/[$,]/g, '');  // strip $ if present
        }

        // Sync spot (silver) → gsrSilver
        const silverValue = document.getElementById('spot').value;
        if (silverValue) {
            document.getElementById('gsrSilver').value = silverValue.replace(/[$,]/g, '');
        }

        // Always recalculate GSR when any of the four fields change
        calcGSR();
    }
});

function calcGSR() {
    let goldText = document.getElementById('gsrGold').value.replace(/[$,]/g, '');
    let silverText = document.getElementById('gsrSilver').value.replace(/[$,]/g, '');

    const gold = parseFloat(goldText) || 0;
    const silver = parseFloat(silverText) || 0;

    if (silver === 0 || gold === 0) {
        document.getElementById('gsrResult').value = 'N/A';
        return;
    }

    const ratio = gold / silver;
    document.getElementById('gsrResult').value = ratio.toFixed(2);
}

function togglePremiumInfo() {
    const info = document.getElementById('premiumInfo');
    if (info.style.display === 'none' || info.style.display === '') {
        info.style.display = 'block';
    } else {
        info.style.display = 'none';
    }
}



function saveStack() {
    const stack = {};
    for (let i = 1; i <= 17; i++) {
        const qty = document.getElementById('no' + i).value;
        if (qty) stack['no' + i] = qty;
    }
    // Also save multipliers if you want (optional)
    for (let i = 1; i <= 17; i++) {
        const mult = document.getElementById('multiplier' + i).value;
        if (mult) stack['multiplier' + i] = mult;
    }

    localStorage.setItem('junkSilverStack', JSON.stringify(stack));
    alert('Stack saved!');
}

function loadStack() {
    const saved = localStorage.getItem('junkSilverStack');
    if (!saved) {
        alert('No saved stack found.');
        return;
    }

    const stack = JSON.parse(saved);

    // Restore quantities and multipliers
    for (let i = 1; i <= 17; i++) {
        if (stack['no' + i]) {
            document.getElementById('no' + i).value = stack['no' + i];
        } else {
            document.getElementById('no' + i).value = '';
        }
        if (stack['multiplier' + i]) {
            document.getElementById('multiplier' + i).value = stack['multiplier' + i];
        }
    }

    // Recalculate melt values for all coins (this fills result1–result16)
    for (let i = 1; i <= 17; i++) {
        if (window['myFunction' + i]) {
            window['myFunction' + i]();
        }
        if (window['calculateDealerOffer' + i]) {
            window['calculateDealerOffer' + i]();
        }
    }

    // Now update totals
    functiontot();
    calculateTotalOunces();

    alert('Stack loaded and fully recalculated!');
}