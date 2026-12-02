<script lang="ts">
  import email from "famfamfam-silk/dist/png/email.png";
  import github from "../assets/icons/github.svg";
  import linkedin from "../assets/icons/linkedin.svg";
</script>

<div class="contact">
  <h1>Contact me</h1>

  <p>I'm always open to connecting! Feel free to reach out at any of my accounts below!</p>

  <div class="contact-method">
    <img class="pixel" src={email.src} alt="" width="48" height="48" />
    <div class="text">
      <h3>Personal Email</h3>
      <a href="mailto:jeremiahjsoe@gmail.com">jeremiahjsoe@gmail.com</a>
    </div>
  </div>
  <div class="contact-method">
    <img src={github.src} alt="" width="48" height="48" />
    <div class="text">
      <h3>GitHub</h3>
      <a href="https://github.com/fiveminus1" target="_blank" rel="noopener noreferrer">/fiveminus1</a>
    </div>
  </div>
  <div class="contact-method">
    <img src={linkedin.src} alt="" width="48" height="48" />
    <div class="text">
      <h3>LinkedIn</h3>
      <a href="https://www.linkedin.com/in/jeremiah-soe/" target="_blank" rel="noopener noreferrer">/in/jeremiah-soe</a>
    </div>
  </div>

</div>

<style lang="scss">
  @use "../styles/textures" as *;

  .contact {
        display: flex;
        flex-direction: column;
        flex: 1;
        padding: 24px 24px;
        border-radius: $radius-pane;

        @include text;
        @include panel;

        h1{
            margin-top: 0;
            margin-bottom: 0;

            & + p {
                margin-top: 0.25em;
            }
        }
        .contact-method {
            display: flex;
            align-items: center;
            gap: 16px;

            img {
                flex-shrink: 0;
            }
            .pixel {
                image-rendering: pixelated;
            }
            & + .contact-method {
                margin-top: 32px;
            }
            h3 {
                margin-block: 0;
            }
        }
    }
</style>