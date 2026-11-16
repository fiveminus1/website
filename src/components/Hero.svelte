<div class="hero">
  <h1>Hello, I'm <span class="name">Jeremiah Soe</span>.</h1>

  <div class="socials">
    <a href="https://github.com/fiveminus1" aria-label="GitHub"><img src="/github.svg" alt="" width="28" height="28" /></a>
    <a href="https://www.linkedin.com/in/jeremiah-soe/" aria-label="LinkedIn"><img src="/linkedin.svg" alt="" width="28" height="28" /></a>
  </div>

  <p>I'm a Computer Science student at the 
    <a href="https://uci.edu/">University of California, Irvine.</a>
    Previously, I interned as a Software Engineer at 
    <a href="https://www.keysight.com/us/en/home.html">Keysight Technologies.</a>
  </p>
  <p>At UC Irvine, I currently serve as the Co-President of the 
    <a href="https://studentcouncil.ics.uci.edu/">ICS Student Council</a>, 
    where I've also contributed to the development of a course planning app called
    <a href="https://antalmanac.com/planner">AntAlmanac Planner.</a></p>
  <p>Want to learn more about me and this website? 
    <a href="/about">Go here!</a>
  </p>
</div>

<style lang="scss">
    @use "../styles/glass" as *;

    .hero {
        display: flex;
        flex-direction: column;
        flex: 1;
        padding: 24px 24px;
        border-radius: 16px;

        @include glass-text;
        @include glass-panel;

        h1{
            font-weight: 300;
            margin-block: 0;
        }
        .socials {
            display: flex;
            gap: 12px;
            margin-block: 12px;

            a {
                display: inline-flex;
                transition: opacity 0.15s;

                &:hover {
                    opacity: 0.6;
                }
            }
        }
        .name {
            font-weight: 800;
        }
    }
</style>
