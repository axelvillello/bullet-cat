import { Scene } from "phaser";

export class Credits extends Scene 
{
    constructor () 
    {
        super('Credits');
    }

    create ()
    {
        this.add.text(512, 60, 'Credits', {
            fontFamily: 'Open Dyslexic', fontSize: 38, color: '#ffffff',
            stroke: '#000000', strokeThickness: 8
        }).setOrigin(0.5);

        this.add.text(512, 160, 'Cat Paw Cursor: JamKats https://ko-fi.com/jamkats', {
            fontFamily: 'Open Dyslexic', fontSize: 16, color: '#ffffff',
            stroke: '#000000', strokeThickness: 8
        }).setOrigin(0.5);

        this.add.text(512, 200, 'Heart Sprite Original: Kjpargeter https://www.magnific.com/author/kjpargeter', {
            fontFamily: 'Open Dyslexic', fontSize: 16, color: '#ffffff',
            stroke: '#000000', strokeThickness: 8
        }).setOrigin(0.5);

        this.add.text(512, 240, 'Book Sprite Original: muhammad.abdullah https://www.magnific.com/author/muhammad-abdullah', {
            fontFamily: 'Open Dyslexic', fontSize: 14, color: '#ffffff',
            stroke: '#000000', strokeThickness: 8
        }).setOrigin(0.5);

        this.input.once('pointerdown', () => {

            this.scene.start('MainMenu');

        });
    }
}