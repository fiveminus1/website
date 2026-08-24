<nav class="navbar">
    <div class="nav-items">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
    </div>
</nav>

<style>
    .navbar {
        display: flex;
        justify-content: center;
        width: 100%;
        box-sizing: border-box;
        background: linear-gradient(to bottom, #fdfdfd 0%, #e9e9e9 45%, #cfcfcf 100%);
    }

    .nav-items {
        position: relative;
        display: flex;
        padding: 6px 10px 0;
    }

    .nav-items a {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        height: 34px;
        min-width: 150px;
        padding: 0 18px;
        justify-content: center;

        color: #333;
        font-weight: 600;
        text-decoration: none;
        text-shadow: 0 1px 0 rgba(255, 255, 255, .8);

        border: 1px solid #888;
        border-bottom: none;
        border-radius: 999px 999px 0 0;

        background: linear-gradient(to bottom, #e6e6e6 0%, #c2c2c2 45%, #9a9a9a 100%);
        box-shadow:
            inset 0 1px 0 #fff,
            0 2px 4px rgba(0, 0, 0, .35);
        overflow: hidden;
    }

    .nav-items a::before {
        content: "";
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 55%;
        border-radius: 999px 999px 0 0;
        background: linear-gradient(to bottom, rgba(255, 255, 255, .85), rgba(255, 255, 255, 0));
        pointer-events: none;
    }

    .nav-items a:hover {
        background: linear-gradient(to bottom, #f0f0f0 0%, #cfcfcf 45%, #a8a8a8 100%);
    }
</style>
