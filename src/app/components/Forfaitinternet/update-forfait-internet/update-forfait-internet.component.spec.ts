import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateForfaitInternetComponent } from './update-forfait-internet.component';

describe('UpdateForfaitInternetComponent', () => {
  let component: UpdateForfaitInternetComponent;
  let fixture: ComponentFixture<UpdateForfaitInternetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateForfaitInternetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateForfaitInternetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
