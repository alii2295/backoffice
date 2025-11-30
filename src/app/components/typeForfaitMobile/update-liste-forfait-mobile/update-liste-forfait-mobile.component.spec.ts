import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateListeForfaitMobileComponent } from './update-liste-forfait-mobile.component';

describe('UpdateListeForfaitMobileComponent', () => {
  let component: UpdateListeForfaitMobileComponent;
  let fixture: ComponentFixture<UpdateListeForfaitMobileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateListeForfaitMobileComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateListeForfaitMobileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
