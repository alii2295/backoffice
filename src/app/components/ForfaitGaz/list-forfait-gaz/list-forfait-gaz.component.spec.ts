import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddForfaitGazComponent } from './list-forfait-gaz.component';

describe('AddForfaitGazComponent', () => {
  let component: AddForfaitGazComponent;
  let fixture: ComponentFixture<AddForfaitGazComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddForfaitGazComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddForfaitGazComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
