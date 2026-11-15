<div class="hero">
  <h1>Hello, I'm <span class="name">Jeremiah Soe</span>.</h1>

  <p>I'm a Computer Science student at the 
    <a href="https://uci.edu/">University of California, Irvine.</a>
    Previously, I interned as a Software Engineer at 
    <a href="https://www.keysight.com/us/en/home.html">Keysight Technologies.</a>
  </p>
  <p>At UC Irvine, I currently serve as the Co-President of the 
    <a href="https://studentcouncil.ics.uci.edu/">ICS Student Council</a>, 
    where I've also contributed to the development of a course planning app called
    <a href="https://antalmanac.com/planner">AntAlmanac Planner.</a></p>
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
        p {
            margin-block: 0;
        }
        h1 + p {
            margin-block-start: 1em;
        }
        p + p {
            margin-block-start: .6em;
        }
        .name {
            font-weight: 800;
    }
    }
</style>
