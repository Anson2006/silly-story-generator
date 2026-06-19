const customName = document.getElementById('customname');
const randomize = document.querySelector('.randomize');
const story = document.querySelector('.story');
function randomValueFromArray(array){
  const random = Math.floor(Math.random() * array.length);
  return array[random];
}
const storyText = "It was 94 fahrenheit outside, so :insertx: went for a walk. When they got to :inserty:, they stared in horror for a few moments, then :insertz:. Bob saw the whole thing, but was not surprised — :insertx: weighs 300 pounds, and it was a hot day.";

const insertX = [
  "Willy the Goblin",
  "Big Daddy",
  "Father Christmas"
];

const insertY = [
  "the soup kitchen",
  "Disneyland",
  "the White House"
];

const insertZ = [
  "spontaneously combusted",
  "melted into a puddle on the sidewalk",
  "turned into a slug and crawled away"
];
randomize.addEventListener('click', result);
function result() {
  // Create a copy of the story template so we don't ruin the original for future clicks
  let newStory = storyText;

  // Select random elements from the arrays
  const xItem = randomValueFromArray(insertX);
  const yItem = randomValueFromArray(insertY);
  const zItem = randomValueFromArray(insertZ);

  // Replace placeholders with the random items
  newStory = newStory.replaceAll(':insertx:', xItem);
  newStory = newStory.replace(':inserty:', yItem);
  newStory = newStory.replace(':insertz:', zItem);

  // If the user typed a name in the input box, replace 'Name' with their name
  if(customName.value !== '') {
    const name = customName.value;
    newStory = newStory.replace('Name', name);
  }

  // If the UK radio button is selected, convert US units to UK units
  if(document.getElementById('uk').checked) {
    // Weight conversion: 300 lbs / 14 = ~21 stone
    const weight = Math.round(300 / 14) + ' stone';
    
    // Temperature conversion: (94°F - 32) * 5/9 = ~34°C
    const temperature = Math.round((94 - 32) * 5 / 9) + ' centigrade';
    
    // Swap the numeric strings out for the new metric strings
    newStory = newStory.replace('94 fahrenheit', temperature);
    newStory = newStory.replace('300 pounds', weight);
  }

  // Inject the final text into the HTML paragraph and reveal the element box
  story.textContent = newStory;
  story.style.visibility = 'visible';
}