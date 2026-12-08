import { Scene } from 'phaser';

export class Preloader extends Scene
{
    constructor ()
    {
        super('Preloader');
    }

    
    init ()
    {
        //  We loaded this image in our Boot Scene, so we can display it here
        //this.add.image(512, 384, 'background');

        //  A simple progress bar. This is the outline of the bar.
        this.add.rectangle(512, 384, 468, 32).setStrokeStyle(1, 0xffffff);

        //  This is the progress bar itself. It will increase in size from the left based on the % of progress.
        const bar = this.add.rectangle(512-230, 384, 4, 28, 0xffffff);

        //  Use the 'progress' event emitted by the LoaderPlugin to update the loading bar
        this.load.on('progress', (progress: any) => {

            //  Update the progress bar (our bar is 464px wide, so 100% = 464px)
            bar.width = 4 + (460 * progress);

        });
    }

    preload ()
    {
        //  Set filepath to the assets for the game
        this.load.setPath('assets');

        // Font loading
        this.load.font('Open Dyslexic', 'fonts/OpenDyslexic-Regular.otf', 'opentype');

        // Load sprites 
        this.load.spritesheet('cat', 'black_2.png', {frameWidth: 31.95, frameHeight: 32});
        this.load.spritesheet('p_bullet1', 'player_bullet_1.png', {frameWidth: 23.8, frameHeight: 17});
        this.load.spritesheet('apathy', 'apathy.png', {frameWidth: 128, frameHeight: 128});
        this.load.spritesheet('subiugatum', 'subiugatum.png', {frameWidth: 128, frameHeight: 128});

         // Endless stage tileset loading
        this.load.image('tiles', 'tilemaps/Tiles-16x16.png');
        this.load.tilemapTiledJSON('map', 'tilemaps/test.json');
    }

    create ()
    {

        //  Move to the MainMenu. You could also swap this for a Scene Transition, such as a camera fade.
        this.scene.start('MainMenu');
    }
}
