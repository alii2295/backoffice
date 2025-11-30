import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateForfaitMobileComponent } from './update-forfait-mobile.component';

describe('UpdateForfaitMobileComponent', () => {
  let component: UpdateForfaitMobileComponent;
  let fixture: ComponentFixture<UpdateForfaitMobileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateForfaitMobileComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateForfaitMobileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
