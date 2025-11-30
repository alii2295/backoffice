import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateForfaitGazComponent } from './update-forfait-gaz.component';

describe('UpdateForfaitGazComponent', () => {
  let component: UpdateForfaitGazComponent;
  let fixture: ComponentFixture<UpdateForfaitGazComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateForfaitGazComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateForfaitGazComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
