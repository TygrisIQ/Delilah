/********* create variables *********/
// useful variables might be: the cost per day, the number of days selected, and elements on the screen that will be clicked or will need to be modified. 
// Do any of these variables need to be initialized when the page is loaded? 
// When do they need to be reset or updated?

document.addEventListener("DOMContentLoaded", () => {
var costPerDay = 40;
var days_selected = 0;
 

const MondayButton = document.getElementById('monday');
const TuesdayButton = document.getElementById('tuesday');
const WendnesdayButton = document.getElementById('wednesday');
const ThursdayButton = document.getElementById('thursday');
const FridayButton = document.getElementById('friday');
const FullButton = document.getElementById('full');
const HalfButton = document.getElementById('half');
const ClearButton = document.getElementById('clear-button');
const CalculatedCost = document.getElementById('calculated-cost');

const dayButtons = [MondayButton, TuesdayButton, WendnesdayButton, ThursdayButton, FridayButton];
/********* colour change days of week *********/
// when the day buttons are clicked, we will apply the "clicked" class to that element, and update any other relevant variables. Then, we can recalculate the total cost.
// added challenge: don't update the dayCounter if the same day is clicked more than once. hint: .classList.contains() might be helpful here!
dayButtons.forEach(b => {
  b.addEventListener('click', function(){
    if (!this.classList.contains('clicked')){
      this.classList.add('clicked');
      days_selected++;
    }else
    {
      this.classList.remove('clicked');
      days_selected--;
    }

    calculate();
  });
});




/********* clear days *********/
// when the clear-button is clicked, the "clicked" class is removed from all days, any other relevant variables are reset, and the calculated cost is set to 0.


ClearButton.addEventListener('click', function(){
  dayButtons.forEach(b => {
    b.classList.remove('clicked');
  });
  days_selected = 0;
  CalculatedCost.innerHTML = '0';
});

/********* change rate *********/
// when the half-day button is clicked, set the daily rate to $20, add the "clicked" class to the "half" element, remove it from the "full" element, and recalculate the total cost.




// when the full-day button is clicked, the daily rate is set back to $35, the clicked class is added to "full" and removed from "half", and the total cost is recalculated.
HalfButton.addEventListener('click', function(){
  costPerDay = 19;
  HalfButton.classList.add('clicked');
  FullButton.classList.remove('clicked');
  calculate();
});
FullButton.addEventListener("click", function(){
  costPerDay = 35;
  FullButton.classList.add('clicked');
  HalfButton.classList.remove('clicked');
  calculate();

});




/********* calculate *********/
// when a calculation is needed, set the innerHTML of the calculated-cost element to the appropriate value

function calculate(){
  const totalCost = costPerDay * days_selected;
  CalculatedCost.innerHTML = totalCost;
}

calculate();

 });
