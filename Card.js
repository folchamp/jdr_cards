"use strict";

class Card {
    constructor(data) {
        console.log(data);

        // cardSymbol : "sac",
        // cardType : "artefact",
        // cardLevel : 1, 
        // cardImageSource : "",
        // cardName : "Cor de l'Invocateur",
        // cardDescription : "Soufflez fort pour appeler à l'aide",
        // cardTextOne : "Déplacez n'importe quel Allié sur une case près de vous. Lancez ensuite un dé.",
        // cardDice : 1,
        // cardTextTwo : "4+ : tous les Ennemis s'approchent d'une case."

        Util.quickStructure(document.body, this,
            [
                "cardContainer",
                [
                    "cardBlackBorderContainer",
                    [
                        "cardContentContainer",
                        [
                            "cardHeaderContainer",
                            "cardSymbolImage",
                            "cardTypeText",
                            "cardLevelText"
                        ],
                        [
                            "cardImageContainer",
                            "cardImageBackgroundContainer"
                        ],
                        [
                            "cardTextContainer",
                            "cardNameText",
                            "cardDescriptionText",
                            "cardTextOneText",
                            "cardDiceContainer",
                            "cardTextTwoContainer",
                            "cardIllustratorText"
                        ]
                    ]
                ]]
        );
        this.cardSymbolImage.src = `${data.cardSymbol}.png`;
        this.cardTypeText.innerText = data.cardName;
        this.cardLevelText.innerText = data.cardLevel;
        this.cardImageBackgroundContainer.style["background-image"] = `url("${data.cardImageSource}")`;
        this.cardNameText.innerText = data.cardType.toUpperCase();
        this.cardDescriptionText.innerText = data.cardDescription;
        this.cardTextOneText.innerText = data.cardTextOne;
        this.cardDice;
        this.cardTextTwoContainer.innerText = data.cardTextTwo;
        this.cardIllustratorText.innerText = `illus. ${data.illustrator}`;
        data.cardDice.forEach((dieColor) => {
            let image = Util.createDOMElement("die", "img", this.cardDiceContainer);
            image.src = `die_${dieColor}.png`;
            console.log(image);
        });
        if (!data.cardTextTwo) { // "" undefined null
            Util.hide(this.cardTextTwoContainer);
        }
    }
}