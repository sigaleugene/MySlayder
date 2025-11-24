const fileName = ['image1.png','image2.png', 'image3.png'];

const tabs =   [document.getElementById('Tab1'),
                document.getElementById('Tab2'),
                document.getElementById('Tab3')];

const point =   [document.getElementById('Point1'),
                 document.getElementById('Point2'),
                 document.getElementById('Point3')];

const countOfImage=3;
let activImage =0;

changeImage(0);

function nextImage(){
    activImage=activImage+1;
    if(activImage==countOfImage) activImage=0;
    changeImage(activImage);
}

function previewImage(){
    activImage=activImage-1;
    if(activImage<0) activImage=countOfImage-1;
    changeImage(activImage);
}

function setFileNameImage(fileName) {
  const myImage = document.getElementById('image1');
  myImage.src = fileName; // Укажите путь к новому изображению
}

function  changeImage(imageId){

   activImage=imageId;
    for(let i=0; i<countOfImage; i+=1){
        tabs[i].classList.remove('selectTab');
        tabs[i].classList.add('unSelectTab');
        
        point[i].classList.remove('selctPoint');
      
    }
    
    tabs[imageId].classList.remove('unSelectTab');
    tabs[imageId].classList.add('selectTab');
    

    point[imageId].classList.add('selctPoint');

    setFileNameImage(fileName[imageId]);
}