/* Counter Logic */
document.addEventListener('DOMContentLoaded', () => {
      const display = document.getElementById('counter-display');
      const inc = document.getElementById('increment-btn');
      const dec = document.getElementById('decrement-btn');
      const res = document.getElementById('reset-btn');

                              let count = 0;

                              const update = () => {
                                        display.textContent = count;
                              };

                              inc.addEventListener('click', () => {
                                        count++;
                                        update();
                              });

                              dec.addEventListener('click', () => {
                                        count--;
                                        update();
                              });

                              res.addEventListener('click', () => {
                                        count = 0;
                                        update();
                              });
});
