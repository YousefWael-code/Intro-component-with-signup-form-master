document.getElementsByClassName("detailsender")[0].onsubmit = function (result) {
    let emailregex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    for (let i = 0; i < 4; ++i) {
        let input = document.getElementsByClassName("formbox")[i].value;

        if (input.length < 1) {
            result.preventDefault();
            document.getElementsByClassName("errormessagewrapper")[i].style.cssText = "display: flex;"
            document.getElementsByClassName("erroricon")[i].style.cssText = "display: inline-block;"
            document.getElementsByClassName("formbox")[i].style.cssText = "border: 0.1rem solid hsl(354, 100%, 66%);"
        } else if (!emailregex.test(input) && i == 2){
            result.preventDefault();
            document.getElementsByClassName("errormessagewrapper")[i].style.cssText = "display: flex;";
            document.getElementsByClassName("erroricon")[i].style.cssText = "display: inline-block;";
            document.getElementsByClassName("formbox")[i].style.cssText = "border: 0.1rem solid hsl(354, 100%, 66%);";
            document.getElementsByClassName("formbox")[i].placeholder = "email@example.com";
        } else {
            document.getElementsByClassName("errormessagewrapper")[i].style.cssText = "display: none;";
            document.getElementsByClassName("erroricon")[i].style.cssText = "display: none;";
            document.getElementsByClassName("formbox")[i].style.cssText = "border: 0.01rem solid hsl(246, 25%, 77%);";
        }
    }
}